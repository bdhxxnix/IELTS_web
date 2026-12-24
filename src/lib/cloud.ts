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
