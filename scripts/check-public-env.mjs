import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());
const allowed = new Set(["NEXT_PUBLIC_CLOUDBASE_KEY", "NEXT_PUBLIC_ESSAY_AI",
  "NEXT_PUBLIC_WECHAT_LOGIN", "NEXT_PUBLIC_LOCAL_GRADING"]);
for (const name of Object.keys(process.env)) {
  if (name.startsWith("NEXT_PUBLIC_") && !allowed.has(name)) {
    throw new Error("Review unapproved public configuration variable: " + name);
  }
}
const key = process.env.NEXT_PUBLIC_CLOUDBASE_KEY;
if (key) {
  // A build-time configuration guard only. Authentication stays on CloudBase.
  const payload = key.split(".")[1];
  let claims;
  try {
    claims = payload && JSON.parse(Buffer.from(payload, "base64url").toString());
  } catch {
    throw new Error("Malformed CloudBase publishable key");
  }
  if (!claims || !["anon", "publishable"].includes(claims.role)) {
    throw new Error("Expected a CloudBase publishable browser key. Check the key type.");
  }
  if (claims.exp && claims.exp * 1000 <= Date.now()) throw new Error("Expired publishable key");
  if (Object.entries(process.env).some(([name, value]) =>
    !name.startsWith("NEXT_PUBLIC_") && /SECRET|PRIVATE_KEY|SERVICE_ROLE|API_KEY/.test(name) && value === key)) {
    throw new Error("Public and private configuration must use separate keys");
  }
} else if (process.env.PAGES_ORIGIN) {
  throw new Error("Pages release requires a CloudBase publishable browser key");
}
if (process.env.PAGES_ORIGIN && process.env.NEXT_PUBLIC_LOCAL_GRADING === "true") {
  throw new Error("Use the hosted grading configuration for Pages");
}
console.log("Public configuration checked");
