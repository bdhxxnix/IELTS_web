import { database, saveRecord, session } from "./cloud";

type Entry = { payload: string | null; revision?: string; pending?: boolean };
type Row = Entry & { item: string };
let owner = "";
let timer: ReturnType<typeof setTimeout>;
let active: Promise<void> | undefined;
let generation = 0;
const prefix = (uid: string) => "study/" + uid + "/";
const guestKey = /^(ielts:(c\d+|reading-type|type-practice|marks):|writing:|ielts-practice-(draft|history)$)/;
export const accountKey = "study-user";
export const syncEvent = "study-sync";

export function selectOwner(uid: string) {
  if (owner !== uid) {
    clearTimeout(timer);
    generation++;
    active = undefined;
  }
  owner = uid;
  localStorage.setItem(accountKey, uid);
}

export function clearDeviceRecords(uid: string) {
  if (!uid) return;
  for (const key of Object.keys(localStorage)) {
    if (key.startsWith(prefix(uid)) || key.startsWith("conflict/" + prefix(uid)) ||
        guestKey.test(key) || /^(score|detail):ielts:c\d+:/.test(key) ||
        key === "ielts-assessment-draft" || key === "ielts-assessment-result" || key === "personal:profile") {
      localStorage.removeItem(key);
    }
  }
}

export function sameOwner(uid: string) {
  return uid === owner;
}

function current(uid: string, version: number) {
  return uid === owner && generation === version && localStorage.getItem(accountKey) === uid;
}

function read(key: string): Entry | null {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : null;
}

export function status(message: string) {
  window.dispatchEvent(new CustomEvent(syncEvent, { detail: message }));
}

function write(item: string, payload: string | null) {
  if (!owner) {
    if (payload === null) localStorage.removeItem(item);
    else localStorage.setItem(item, payload);
    return;
  }
  if (localStorage.getItem(accountKey) !== owner) throw new Error("账号已切换");
  const key = prefix(owner) + item;
  try {
    const entry = read(key);
    localStorage.setItem(key, JSON.stringify({ ...entry, payload, pending: true }));
  } catch (error) {
    status("空间不足，未保存");
    throw error;
  }
  status("待同步");
  clearTimeout(timer);
  timer = setTimeout(() => void flush().catch(() => status("待同步，请重试")), 1200);
}

export const studyStore = {
  getItem(item: string) {
    return owner ? read(prefix(owner) + item)?.payload ?? null : localStorage.getItem(item);
  },
  setItem: write,
  removeItem(item: string) { write(item, null); },
};

export async function importGuest(removeCopies = false) {
  const uid = owner;
  const version = generation;
  if (!uid || !current(uid, version)) throw new Error("请重新登录");
  const copies = new Map<string, string>();
  for (const item of Object.keys(localStorage).filter(key => guestKey.test(key))) {
    const value = localStorage.getItem(item);
    if (value === null) continue;
    const existing = read(prefix(uid) + item);
    if (!existing) write(item, value);
    if (!existing || existing.payload === value) copies.set(item, value);
  }
  await flush();
  if (!current(uid, version)) throw new Error("账号已切换");
  if (removeCopies) {
    for (const [item, value] of copies) {
      const saved = read(prefix(uid) + item);
      if (saved?.revision && !saved.pending && saved.payload === value && localStorage.getItem(item) === value) {
        localStorage.removeItem(item);
      }
    }
  }
}

export function pending(uid: string) {
  return Object.keys(localStorage).filter(k => k.startsWith(prefix(uid)) && read(k)?.pending);
}

async function upload(uid: string, version: number) {
  const db = await database();
  while (uid && current(uid, version)) {
    const key = pending(uid)[0];
    if (!key) { status("已同步"); return; }
    if (await session() !== uid || !current(uid, version)) throw new Error("请重新登录");
    const before = read(key)!;
    const item = key.slice(prefix(uid).length);
    let revision = await saveRecord(uid, item, before.payload, before.revision);
    if (!current(uid, version)) return;
    if (!revision) {
      const remote = await db.from("ielts_records").select("payload,revision").eq("owner_id", uid).eq("item", item);
      if (!current(uid, version)) return;
      const row = remote.data?.[0];
      if (remote.error || !row) throw new Error("上传失败");
      if (row.payload !== before.payload) {
        // Preserve both versions for explicit reconciliation on the account page.
        localStorage.setItem("conflict/" + key, JSON.stringify(row));
        throw new Error("存在不同版本");
      }
      revision = String(row.revision);
    }
    const latest = read(key)!;
    localStorage.setItem(key, JSON.stringify({ ...latest, revision, pending: latest.payload !== before.payload }));
  }
}

export async function flush() {
  if (!owner) return;
  const version = generation;
  if (!active) active = upload(owner, version).finally(() => {
    if (version === generation) active = undefined;
  });
  await active;
}

export function conflicts(uid: string) {
  return pending(uid).filter(k => localStorage.getItem("conflict/" + k));
}

export function resolveConflict(key: string, local: boolean) {
  if (!owner || !key.startsWith(prefix(owner))) return;
  const remote = read("conflict/" + key);
  if (!remote) return;
  localStorage.setItem(key, JSON.stringify(local ? { ...read(key), revision: remote.revision } : remote));
  localStorage.removeItem("conflict/" + key);
}

export async function restore(uid: string) {
  const version = generation;
  if (!uid || !current(uid, version)) return;
  const db = await database();
  for (let offset = 0; ; offset += 50) {
    const { data, error } = await db.from("ielts_records").select("item,payload,revision")
      .eq("owner_id", uid).order("item").range(offset, offset + 49);
    if (error || !data || !current(uid, version)) throw new Error("读取失败");
    for (const row of data as Row[]) {
      const key = prefix(uid) + row.item;
      if (!read(key)?.pending) localStorage.setItem(key, JSON.stringify({ payload: row.payload, revision: row.revision }));
    }
    if (data.length < 50) break;
  }
  await flush();
}

// Read only this account's objective test attempts, including imported guest history.
export function personalScores(uid: string) {
  if (!uid || owner !== uid || localStorage.getItem(accountKey) !== uid) return [];
  const root = prefix(uid);
  return Object.keys(localStorage).flatMap(key => {
    if (!key.startsWith(root)) return [];
    const match = /^(ielts:c\d+:(?:reading|listening):\d+):history$/.exec(key.slice(root.length));
    if (!match) return [];
    const payload = studyStore.getItem(match[0]);
    return ["score:", "detail:"].map(kind => ({ owner_id: uid, item: kind + match[1], payload }));
  });
}
