"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Card } from "@/components/shared/Card";
import { Button } from "@/components/shared/Button";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { PillBadge } from "@/components/shared/PillBadge";
import { AudioPlayer } from "@/components/shared/AudioPlayer";
import { listeningPractices, type ListeningQuestion } from "@/lib/listening-data";
import {
  CaretLeft,
  Headphones,
  Check,
  X as XIcon,
  Lightbulb,
  Trophy,
  Clock,
  ArrowRight,
  ArrowLeft,
  Question,
} from "@phosphor-icons/react";

export function ListeningPracticeClient({ id }: { id: string }) {
  const practice = listeningPractices.find((p) => p.id === id);

  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);

  if (!practice) {
    return (
      <MainLayout>
        <section className="min-h-[100dvh] pt-24 pb-16 flex items-center justify-center">
          <div className="text-center">
            <p className="text-3xl font-semibold text-slate-300 mb-2">404</p>
            <p className="text-slate-500 mb-6">未找到该练习</p>
            <Button variant="primary" href="/listening">返回听力练习</Button>
          </div>
        </section>
      </MainLayout>
    );
  }

  const score = useMemo(() => {
    if (!submitted) return null;
    let correct = 0;
    practice.questions.forEach((q) => {
      const userAnswer = answers[q.id];
      const correctAnswer = q.correctAnswer;
      if (Array.isArray(correctAnswer)) {
        if (Array.isArray(userAnswer) && userAnswer.length === correctAnswer.length) {
          const sorted = [...userAnswer].sort();
          const sortedCorrect = [...correctAnswer].sort();
          if (sorted.every((a, i) => a === sortedCorrect[i])) correct++;
        }
      } else {
        if (typeof userAnswer === "string" && userAnswer.toLowerCase().trim() === correctAnswer.toLowerCase().trim()) {
          correct++;
        }
      }
    });
    return { correct, total: practice.questions.length, pct: Math.round((correct / practice.questions.length) * 100) };
  }, [submitted, answers, practice]);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setCurrentQ(0);
  };

  const renderQuestionInput = (q: ListeningQuestion, _index: number) => {
    const userAnswer = answers[q.id];
    const isCorrect = submitted
      ? (() => {
          const correct = q.correctAnswer;
          if (Array.isArray(correct)) {
            if (Array.isArray(userAnswer) && userAnswer.length === correct.length) {
              const sorted = [...userAnswer].sort();
              const sortedCorrect = [...correct].sort();
              return sorted.every((a, i) => a === sortedCorrect[i]);
            }
            return false;
          }
          return typeof userAnswer === "string" && userAnswer.toLowerCase().trim() === correct.toLowerCase().trim();
        })()
      : null;

    switch (q.type) {
      case "fill-blank":
        return (
          <div className="space-y-3">
            <input
              type="text"
              value={(answers[q.id] as string) || ""}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
              disabled={submitted}
              placeholder="在此输入答案..."
              className={`w-full rounded-xl border px-4 py-3 text-base transition-colors ${
                submitted && isCorrect
                  ? "border-green-300 bg-green-50/30 text-green-700"
                  : submitted && !isCorrect
                    ? "border-red-300 bg-red-50/30 text-red-700"
                    : "border-slate-200 focus:border-blue-500 focus:ring-3 focus:ring-blue-500/10"
              }`}
            />
            {submitted && (
              <div className="flex items-start gap-2 rounded-lg bg-slate-50 p-3">
                <span className="text-xs font-medium text-slate-400 mt-0.5">答案:</span>
                <span className="text-sm font-semibold text-green-700">
                  {Array.isArray(q.correctAnswer) ? q.correctAnswer.join(", ") : q.correctAnswer}
                </span>
              </div>
            )}
          </div>
        );

      case "choice":
        return (
          <div className="space-y-2">
            {q.options?.map((opt) => {
              const isSelected = answers[q.id] === opt;
              const isCorrectOpt = q.correctAnswer === opt;
              return (
                <button
                  key={opt}
                  onClick={() => !submitted && setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                  disabled={submitted}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                    submitted && isCorrectOpt
                      ? "border-green-300 bg-green-50/30"
                      : submitted && isSelected && !isCorrectOpt
                        ? "border-red-300 bg-red-50/30"
                        : isSelected
                          ? "border-blue-500 bg-blue-50/30 ring-1 ring-blue-500/20"
                          : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <span className="font-medium">{opt}</span>
                  {submitted && isCorrectOpt && <Check size={16} weight="bold" className="inline ml-2 text-green-500" />}
                  {submitted && isSelected && !isCorrectOpt && <XIcon size={16} weight="bold" className="inline ml-2 text-red-500" />}
                </button>
              );
            })}
          </div>
        );

      case "multiple-choice":
        return (
          <div className="space-y-2">
            {q.options?.map((opt) => {
              const selected = (answers[q.id] as string[]) || [];
              const isChecked = selected.includes(opt);
              const correctAnswers = q.correctAnswer as string[];
              const isCorrectOpt = correctAnswers.includes(opt);

              const toggle = () => {
                if (submitted) return;
                setAnswers((prev) => {
                  const current = (prev[q.id] as string[]) || [];
                  if (current.includes(opt)) {
                    return { ...prev, [q.id]: current.filter((o) => o !== opt) };
                  }
                  return { ...prev, [q.id]: [...current, opt] };
                });
              };

              return (
                <button
                  key={opt}
                  onClick={toggle}
                  disabled={submitted}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                    submitted && isCorrectOpt
                      ? "border-green-300 bg-green-50/30"
                      : submitted && isChecked && !isCorrectOpt
                        ? "border-red-300 bg-red-50/30"
                        : isChecked
                          ? "border-blue-500 bg-blue-50/30"
                          : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <span className={`inline-flex h-5 w-5 items-center justify-center rounded border mr-2 text-xs ${
                    isChecked ? "bg-blue-500 border-blue-500 text-white" : "border-slate-300"
                  }`}>
                    {isChecked ? "✓" : ""}
                  </span>
                  {opt}
                  {submitted && isCorrectOpt && <Check size={16} weight="bold" className="inline ml-2 text-green-500" />}
                </button>
              );
            })}
          </div>
        );

      case "map":
      case "matching":
        return (
          <div className="space-y-2">
            {q.options?.map((opt) => {
              const isSelected = answers[q.id] === opt;
              const isCorrect = Array.isArray(q.correctAnswer)
                ? q.correctAnswer.includes(opt)
                : opt.startsWith(q.correctAnswer as string);

              return (
                <button
                  key={opt}
                  onClick={() => !submitted && setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                  disabled={submitted}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                    submitted && isCorrect
                      ? "border-green-300 bg-green-50/30"
                      : submitted && isSelected && !isCorrect
                        ? "border-red-300 bg-red-50/30"
                        : isSelected
                          ? "border-blue-500 bg-blue-50/30 ring-1 ring-blue-500/20"
                          : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {opt}
                  {submitted && isCorrect && <Check size={16} weight="bold" className="inline ml-2 text-green-500" />}
                  {submitted && isSelected && !isCorrect && <XIcon size={16} weight="bold" className="inline ml-2 text-red-500" />}
                </button>
              );
            })}
          </div>
        );

      default:
        return null;
    }
  };

  const q = practice.questions[currentQ];
  const answeredCount = Object.keys(answers).length;

  return (
    <MainLayout>
      <section className="min-h-[100dvh] bg-slate-50 pt-24 pb-16">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          {/* Back link */}
          <Link
            href="/listening"
            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6"
          >
            <CaretLeft size={16} />
            返回听力练习
          </Link>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <PillBadge variant="info">{practice.typeLabel}</PillBadge>
              {practice.difficulty === "easy" && <PillBadge variant="good">基础</PillBadge>}
              {practice.difficulty === "medium" && <PillBadge variant="warning">进阶</PillBadge>}
              {practice.difficulty === "hard" && <PillBadge variant="critical">挑战</PillBadge>}
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Clock size={14} /> {practice.estimatedTime}
              </span>
            </div>
            <h1 className="text-2xl font-semibold text-slate-900 lg:text-3xl">
              {practice.title}
            </h1>
          </div>

          {/* Audio section */}
          <div className="mb-8 space-y-4">
            <Card>
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                  <Headphones size={28} weight="duotone" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">听力材料</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500 text-chinese">
                    {practice.audioDescription}
                  </p>
                </div>
              </div>
              <AudioPlayer
                src={practice.audioSrc}
                title={practice.title}
              />
            </Card>
            {practice.audioReference && (
              <p className="text-xs text-slate-400 text-center">
                音频来源参考：
                <a
                  href={practice.audioReference}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 text-blue-500 hover:text-blue-600 underline"
                >
                  YouTube 搜索
                </a>
                <span className="mx-2">|</span>
                将MP3文件放入 <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">public/audio/</code> 目录即可播放
              </p>
            )}
          </div>

          {/* Score result after submit */}
          {submitted && score && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <Card className={`border-2 ${score.pct >= 80 ? "border-green-200 bg-green-50/30" : score.pct >= 60 ? "border-amber-200 bg-amber-50/30" : "border-red-200 bg-red-50/30"}`}>
                <div className="flex items-center gap-4">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${
                    score.pct >= 80 ? "bg-green-100 text-green-600" :
                    score.pct >= 60 ? "bg-amber-100 text-amber-600" :
                    "bg-red-100 text-red-600"
                  }`}>
                    <Trophy size={32} weight="duotone" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900">
                      {score.correct} / {score.total} 正确
                    </h3>
                    <p className="text-sm text-slate-500">
                      {score.pct >= 80 ? "太棒了！你对这部分内容掌握得很好。" :
                       score.pct >= 60 ? "还不错！再看看错题的解析，巩固一下。" :
                       "继续加油！仔细阅读每道题的解析和技巧提示。"}
                    </p>
                  </div>
                  <div className="text-center">
                    <span className={`text-3xl font-bold ${
                      score.pct >= 80 ? "text-green-600" :
                      score.pct >= 60 ? "text-amber-600" : "text-red-600"
                    }`}>
                      {score.pct}%
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex gap-3">
                  <Button variant="secondary" size="sm" onClick={handleReset}>
                    重新练习
                  </Button>
                  <Button variant="primary" size="sm" href="/listening">
                    更多练习
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Question card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card padding="lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 font-mono text-sm font-bold text-blue-600">
                      {q.number}
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      第 {currentQ + 1} / {practice.questions.length} 题
                    </span>
                  </div>
                  <div className="text-xs text-slate-400">
                    已答 {answeredCount}/{practice.questions.length}
                  </div>
                </div>

                <p className="text-base leading-relaxed text-slate-800 whitespace-pre-line mb-6">
                  {q.text}
                </p>

                <p className="text-xs font-medium text-slate-400 mb-3">
                  {practice.instructions}
                </p>

                {renderQuestionInput(q, currentQ)}

                {/* Explanation after submit */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-5 space-y-3"
                  >
                    <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Lightbulb size={18} weight="duotone" className="text-blue-500" />
                        <span className="text-sm font-semibold text-blue-700">答案解析</span>
                      </div>
                      <p className="text-sm leading-relaxed text-blue-600 text-chinese">
                        {q.explanation}
                      </p>
                    </div>
                    {q.skillTip && (
                      <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-4">
                        <div className="flex items-center gap-2 mb-1">
                          <Question size={18} weight="duotone" className="text-amber-500" />
                          <span className="text-sm font-semibold text-amber-700">答题技巧</span>
                        </div>
                        <p className="text-sm leading-relaxed text-amber-600 text-chinese">
                          {q.skillTip}
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-between">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentQ((prev) => Math.max(0, prev - 1))}
              disabled={currentQ === 0}
            >
              <ArrowLeft size={16} className="mr-1" />
              上一题
            </Button>

            <div className="flex gap-2">
              {practice.questions.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentQ(i)}
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    i === currentQ ? "bg-blue-500" :
                    answers[practice.questions[i].id] ? "bg-blue-200" : "bg-slate-200"
                  }`}
                />
              ))}
            </div>

            {currentQ < practice.questions.length - 1 ? (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setCurrentQ((prev) => Math.min(practice.questions.length - 1, prev + 1))}
              >
                下一题
                <ArrowRight size={16} className="ml-1" />
              </Button>
            ) : (
              !submitted && (
                <Button variant="cta" size="sm" onClick={handleSubmit}>
                  提交答案
                </Button>
              )
            )}
          </div>

          {/* Progress */}
          <div className="mt-6">
            <ProgressBar
              value={currentQ + 1}
              max={practice.questions.length}
              size="sm"
              color="blue"
            />
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
