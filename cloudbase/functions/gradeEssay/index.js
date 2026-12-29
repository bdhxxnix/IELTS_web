const sdk = require("@cloudbase/node-sdk");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { checkEssay, parseAssessment, rubric } = require("./bundle/essay-grader");
const questions = require("./bundle/questions.json");

const instructions = rubric.replace("Reference is an illustrative summary, not the chart; do not assume omitted facts are wrong.",
  "Inspect all supplied images or table rows. Do not invent unreadable values.") + `
Return JSON only. Use {"readable":false} for an invalid response. Otherwise use
{"readable":true,"task":{"score":6,"feedback":"..."},"coherence":{"score":6,"feedback":"..."},
"vocabulary":{"score":6,"feedback":"..."},"grammar":{"score":6,"feedback":"..."},
"edits":[{"original":"exact excerpt","revision":"corrected English","reason":"中文解释"}],
"rewrite":"English model paragraph"}.
Scores shown illustrate the schema only. Independently assess each band.
Include up to three useful sentence edits, quoting the student's essay exactly.
Rewrite one body paragraph at Band 7+ level, preserving the author's position and evidence.`;

async function reserve(app, uid) {
  const { data, error } = await app.rdb().rpc("ielts_reserve_essay", { p_uid: uid });
  if (error || typeof data !== "boolean") throw new Error("Quota unavailable");
  return data;
}

async function evaluate(event, user, key, allocate, send) {
  if (!user?.uid || user.isAnonymous !== false) return { code: "LOGIN" };
  const { promptId, text } = event ?? {};
  if (typeof promptId !== "string" || !Object.hasOwn(questions, promptId) ||
      typeof text !== "string" || text.length > 6500) return { code: "INVALID" };
  const { task, prompt, charts, table } = questions[promptId];
  if (checkEssay({ task, prompt, text })) return { code: "INVALID" };
  if (!key) return { code: "UNAVAILABLE" };
  if (!await allocate(user.uid)) return { code: "LIMIT" };

  const content = [{ type: "text", text: JSON.stringify({ task, prompt, table, essay: text }) }];
  for (const file of charts) {
    const bytes = readFileSync(join(__dirname, "bundle", file));
    const mime = file.endsWith(".png") ? "png" : "jpeg";
    content.push({ type: "image_url", image_url: { url: "data:image/" + mime + ";base64," + bytes.toString("base64") } });
  }
  const response = await send("https://api.deepseek.com/chat/completions", {
    method: "POST", signal: AbortSignal.timeout(55000),
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "deepseek-flash", thinking: { type: "disabled" }, temperature: 0, max_tokens: 1800,
      response_format: { type: "json_object" },
      messages: [{ role: "system", content: instructions }, { role: "user", content }],
    }),
  });
  if (!response.ok) return { code: "UNAVAILABLE" };
  const choice = (await response.json()).choices?.[0];
  if (choice?.finish_reason !== "stop") return { code: "UNAVAILABLE" };
  const raw = JSON.parse(choice.message.content);
  const result = parseAssessment(raw);
  if (!result) return { code: "INVALID" };
  const edits = Array.isArray(raw.edits) ? raw.edits.slice(0, 3).flatMap(item => {
    const { original, revision, reason } = item ?? {};
    if (![original, revision, reason].every(s => typeof s === "string" && s.trim() && s.length <= 600)
        || !text.includes(original)) return [];
    return [{ original, revision, reason }];
  }) : [];
  const rewrite = typeof raw.rewrite === "string" && raw.rewrite.length <= 2000 ? raw.rewrite : "";
  return { code: "OK", result: { ...result, edits, rewrite, chart: task === 1 } };
}

exports.evaluate = evaluate;
exports.main = async event => {
  try {
    const app = sdk.init({});
    return await evaluate(event, app.auth().getUserInfo(), process.env.DEEPSEEK_API_KEY, uid => reserve(app, uid), fetch);
  } catch {
    return { code: "UNAVAILABLE" };
  }
};
