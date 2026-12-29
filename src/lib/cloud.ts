import cloudbaseConfig from "../../cloudbaserc.json";

export const enabled = !!process.env.NEXT_PUBLIC_CLOUDBASE_KEY;
export const wechat = process.env.NEXT_PUBLIC_WECHAT_LOGIN === "true";

async function initialize() {
  const { default: sdk } = await import("@cloudbase/js-sdk");
  return sdk.init({
    env: cloudbaseConfig.envId,
    accessKey: process.env.NEXT_PUBLIC_CLOUDBASE_KEY!,
    auth: { detectSessionInUrl: true },
  });
}

let client: ReturnType<typeof initialize> | undefined;
export const cloud = () => client ??= initialize();

export async function session() {
  const { data, error } = await (await cloud()).auth.getSession();
  if (error) throw error;
  return data?.session?.user?.id as string | undefined;
}

export async function database() {
  return (await cloud()).rdb();
}

// The installed rdb client exposes table operations only.
export async function classroomRpc(
  name: "ielts_invite" | "ielts_activate_teacher" | "ielts_rotate_invite",
  args: Record<string, string | null>,
) {
  const { accessToken } = await (await cloud()).auth.getAccessToken();
  if (!accessToken) throw new Error("请重新登录");
  const response = await fetch(
    "https://" + cloudbaseConfig.envId + ".api.tcloudbasegateway.com/v1/rdb/rest/rpc/" + name,
    {
      method: "POST",
      headers: { Authorization: "Bearer " + accessToken, "Content-Type": "application/json" },
      body: JSON.stringify(args),
    },
  );
  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    throw Object.assign(new Error("班级操作失败"), {
      status: response.status,
      code: payload?.message === "Unenrolled account required" ? payload.message : payload?.code,
    });
  }
  const data: { teacher_name: string; class_name: string }[] = name === "ielts_invite" ? await response.json() : [];
  return { data, error: null };
}
