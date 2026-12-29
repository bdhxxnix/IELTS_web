import assert from "node:assert/strict";
import { authFeedback } from "../src/lib/auth-feedback.ts";

for (const [step, error, code] of [
  ["send", new TypeError("Failed to fetch"), "NET04"],
  ["send", { code: "NETWORK_ERROR" }, "NET04"],
  ["send", { error: "INVALID_ORIGIN" }, "NET02"],
  ["send", { status: 429 }, "AUTH01"],
  ["send", { code: "RATE_LIMITED" }, "AUTH01"],
  ["send", { code: "SMTP_ERROR" }, "MAIL01"],
  ["send", new Error("NO_OTP_HANDLER"), "MAIL03"],
  ["teacher", { code: "USER_ALREADY_EXISTS" }, "REG01"],
  ["register", { message: "weak password" }, "REG02"],
  ["password", { code: "INVALID_USERNAME_OR_PASSWORD" }, "AUTH05"],
  ["verify", { code: "OTP_EXPIRED" }, "OTP01"],
  ["verify", { code: "INVALID_VERIFICATION_CODE" }, "OTP02"],
  ["activate", { code: "22P02" }, "TEACH01"],
  ["activate", { code: "P0002" }, "TEACH02"],
  ["activate", { code: "Unenrolled account required" }, "TEACH03"],
  ["activate", { code: "23505" }, "TEACH04"],
  ["send", undefined, "AUTH09"],
]) assert.ok(authFeedback(error, step).includes(code), code);
assert.match(authFeedback(null, "send", true), /NET01/);
assert.doesNotMatch(authFeedback({ message: "student@example.com 123456" }, "send"), /@|123456/);
console.log("19 auth feedback checks passed");
