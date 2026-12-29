"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cloud, session } from "@/lib/cloud";
import { countWords, generateSessionId, savePracticeSession, type EssayResult } from "@/lib/practice-storage";
import { checkEssay, grade, type Submission } from "@/lib/essay-grader";

function reviewDraft({ text, task }: Submission) {
  const words = text.match(/[a-z]+(?:['’-][a-z]+)*/gi)?.length ?? 0;
  const target = task === 1 ? 150 : 250;
  const paragraphs = text.trim().split(/\n+/).filter(line => line.trim()).length;
  const tips = [words >= target ? `已达到 ${target} 词要求。` : `还差 ${target - words} 个英文单词，` +
    (task === 1 ? "可补充主要特征或关键细节。" : "可用具体例子展开论点。")];
  if (paragraphs === 1) tips.push(task === 1 ? "建议将概述和具体细节分段。" : "建议将引言、主体论证和结论分段。");
  const repeated = text.match(/\b(the|a|an|is|are|to|of|and|in|for)\s+\1\b/i);
  if (repeated) tips.push(`检查重复用词 “${repeated[0]}”。`);
  const agreement = text.match(/\b(people|they|these|we)\s+(is|has|was)\b/i);
  if (agreement) tips.push(`检查 “${agreement[0]}” 的主谓一致，复数主语通常搭配 are、have 或 were。`);
  if (/\bi\b/.test(text)) tips.push("第一人称代词 i 应大写为 I。");
  if (!/[.!?]["'”’)]?$/.test(text.trim())) tips.push("检查末句是否缺少句号。");
  return { words, paragraphs, tips };
}

const online = process.env.NEXT_PUBLIC_ESSAY_AI === "true";

type EssayGradeProps = Submission & { promptId: string; checklist?: { label: string; items: string[] }[] };

export function EssayGrade(input: EssayGradeProps) {
  const { text, task, prompt, reference, promptId } = input;
  const [review, setReview] = useState<ReturnType<typeof reviewDraft> | null>(null);
  const [result, setResult] = useState<EssayResult | null>(null);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [login, setLogin] = useState(false);
  const [local, setLocal] = useState(false);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  useEffect(() => {
    if (process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_LOCAL_GRADING === "true") setLocal(["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname));
  }, []);
  const request = useRef<AbortController | null>(null);
  useEffect(() => {
    setLogin(false);
    setReview(null);
    setResult(null);
    setMessage("");
    setPending(false);
    setChecked({});
    return () => {
      request.current?.abort();
      request.current = null;
    };
  }, [text, task, prompt, reference, promptId]);

  async function assess(remote = false) {
    if (request.current && !pending) return;
    if (pending) {
      request.current?.abort();
      request.current = null;
      setPending(false);
      setMessage(local ? "已取消批改。" : "已停止等待。已提交的请求可能仍会计入今日次数。");
      return;
    }
    if (review && !remote) {
      setReview(null);
      setMessage("");
      setResult(null);
      return;
    }
    setReview(reviewDraft(input));
    if (!local && !remote) return;
    const problem = checkEssay(input);
    setMessage(problem);
    if (problem) return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    const timeout = window.setTimeout(() => {
      if (request.current !== controller) return;
      controller.abort();
      request.current = null;
      setPending(false);
      setMessage("批改超时，请稍后重试。");
    }, remote ? 70000 : 420000);
    try {
      if (remote) {
        const uid = await session();
        if (controller.signal.aborted) return;
        if (!uid) {
          setLogin(true);
          return;
        }
        setLogin(false);
        const { result: reply } = await (await cloud()).callFunction({
          name: "gradeEssay", data: { promptId, text },
        }, undefined, { timeout: 70000 });
        if (controller.signal.aborted || uid !== await session() || request.current !== controller) return;
        if (reply?.code === "LOGIN") return setLogin(true);
        if (reply?.code === "LIMIT") return setMessage("今日账号或全站 AI 批改额度已用完，北京时间零点重置。");
        if (reply?.code === "INVALID") return setMessage("无法评估这篇作文，请检查题目和英文正文。");
        if (reply?.code !== "OK" || !reply.result) throw new Error("Unavailable");
        const assessment: EssayResult = reply.result;
        setResult(assessment);
        const saved = savePracticeSession({
          id: generateSessionId(), date: new Date().toISOString(), promptId,
          taskType: task === 1 ? "task1" : "task2", essayText: text, wordCount: countWords(text),
          timeTakenSeconds: 0, checklistScores: {}, assessment,
        });
        setMessage(saved ? "已保存到「我的作文」。" : "保存失败，请复制批改结果。");
        return;
      }
      if (process.env.NODE_ENV !== "development" && process.env.NEXT_PUBLIC_LOCAL_GRADING !== "true") return;
      const assessment = await grade(input, controller.signal);
      if (request.current !== controller) return;
      setResult(assessment);
      if (!assessment) setMessage("未能识别完整的英文作文，请检查正文。");
    } catch {
      if (request.current === controller) {
        setMessage(controller.signal.aborted ? "批改超时，请稍后重试。" : "批改服务暂不可用，未生成分数。请稍后重试。");
      }
    } finally {
      window.clearTimeout(timeout);
      if (request.current === controller) {
        request.current = null;
        setPending(false);
      }
    }
  }


  return (
    <section lang="zh-CN" className="mt-4 text-sm leading-6">
      <button type="button" disabled={!text.trim()} onClick={()=>assess()}
        title={!text.trim() ? "请输入作文后即可批改" : undefined}
        className="exam-grade rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60">
        {pending ? (local ? "取消批改" : "停止等待") : review ? "收起反馈" : "批改作文"}
      </button>
      {input.checklist?.length ? <details className="essay-self-check">
        <summary>完成自评清单</summary>
        <p>对照批改结果复盘，勾选已完成的改进项。</p>
        {input.checklist.map(group => <fieldset key={group.label}>
          <legend>{group.label}</legend>
          {group.items.map(item => <label key={item} className="essay-check-row">
            <input type="checkbox" checked={!!checked[item]}
              onChange={event => setChecked(current => ({ ...current, [item]: event.target.checked }))} />
            <span>{item}</span>
          </label>)}
        </fieldset>)}
        <p>{Object.values(checked).filter(Boolean).length} / {input.checklist.reduce((sum, group) => sum + group.items.length, 0)} 项已完成</p>
      </details> : null}
      <div role="status">
        {review && <div className="mt-3 border-t border-slate-200 pt-3">
          <strong>基础检查 · {review.words} 个英文单词 · {review.paragraphs} 段</strong>
          <ul className="my-2 list-disc pl-5">{review.tips.map(tip => <li key={tip}>{tip}</li>)}</ul>
          {online && !local && !result && !pending && <div className="my-3">
            <p>登录后每天可提交 3 次。点击后，题目、图表和作文将发送给 DeepSeek 进行评分。请勿填写个人信息。</p>
            {login ? <Link className="pen-link" href="/login">登录后使用 AI 批改 →</Link> :
              <button className="exam-grade mt-2 rounded-lg bg-blue-700 px-4 py-2 text-white"
                type="button" onClick={()=>assess(true)}>提交 AI 四项评分</button>}
          </div>}
          {pending ? "正在评估四项表现，可能需要几分钟…" : message}
        </div>}
      </div>
      {result && <EssayFeedback task={task} result={result} reference={reference} />}
    </section>
  );
}

export function EssayFeedback({ task, result, reference }: {
  task: 1 | 2; result: EssayResult; reference?: string;
}) {
  const names = {
    task: task === 1 ? "任务完成情况 · Task Achievement" : "任务回应 · Task Response",
    coherence: "连贯与衔接 · Coherence and Cohesion",
    vocabulary: "词汇资源 · Lexical Resource",
    grammar: "语法多样性与准确性 · Grammatical Range and Accuracy",
  };

  return <>
        <div className="mt-3 text-lg font-semibold">Task {task} 参考估分 · Band {result.band.toFixed(1)}</div>
        <p className="my-2 text-sm opacity-80">
          四项各占 25%，均分按 0.5 分取整。AI 估分仅供练习。
          {task === 1 && !result.chart && (reference ? "批改依据题目和范文，未直接核对原图。" : "仅依据文字题目，无法核对原图。")}
        </p>
        <dl className="mt-3 divide-y divide-slate-200">
          {result.criteria.map(({ key, score, feedback }) => (
            <div key={key} className="py-3">
              <dt className="flex items-baseline justify-between gap-3 font-semibold">
                {names[key]}
                <span className="shrink-0 text-lg tabular-nums">{score.toFixed(1)}</span>
              </dt>
              <dd lang="en" className="mt-1 opacity-80">{feedback}</dd>
            </div>
          ))}
        </dl>

    {result.edits?.map(({ original, revision, reason }, index) =>
      <div className="my-4 border-l-2 border-blue-400 pl-3" key={index}>
        <del lang="en">{original}</del>
        <p className="font-medium" lang="en">{revision}</p>
        <p>{reason}</p>
      </div>)}
    {result.rewrite && <details className="mt-3">
      <summary className="cursor-pointer font-semibold">参考段落改写</summary>
      <p className="mt-2" lang="en">{result.rewrite}</p>
    </details>}
  </>;
}
