// The 20 papers (~640 KiB of JSON) are shared by all four skills.
// Keep transcripts separate so opening reviews cannot evict the question bank.
const papers = new Map<string, unknown>();
const transcripts = new Map<string, unknown>();
const pending = new Map<string, Promise<unknown>>();

export function loadPracticePaper<T>(url: string): Promise<T> {
  const transcript = url.endsWith("-audio.json");
  const cache = transcript ? transcripts : papers;
  const limit = transcript ? 4 : 24;
  if (cache.has(url)) {
    const data = cache.get(url) as T;
    cache.delete(url);
    cache.set(url, data);
    return Promise.resolve(data);
  }
  const existing = pending.get(url);
  if (existing) return existing as Promise<T>;

  const request = fetch(url).then(async response => {
    if (!response.ok) throw new Error("Paper unavailable");
    const data = await response.json() as T;
    cache.set(url, data);
    if (cache.size > limit) cache.delete(cache.keys().next().value!);
    return data;
  }).finally(() => pending.delete(url));
  pending.set(url, request);
  return request;
}

export async function mapWithConcurrency<T, R>(
  values: T[],
  concurrency: number,
  map: (value: T, index: number) => Promise<R>,
): Promise<R[]> {
  const result = new Array<R>(values.length);
  let cursor = 0;
  async function worker() {
    while (cursor < values.length) {
      const index = cursor++;
      result[index] = await map(values[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, values.length) }, worker));
  return result;
}
