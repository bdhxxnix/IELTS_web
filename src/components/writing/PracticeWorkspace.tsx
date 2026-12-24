"use client";

import { Annotations } from "@/components/study/Annotations";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Textarea } from "@/components/shared/Textarea";
import { basePath } from "@/lib/utils/path";
import { PracticeTimer } from "./PracticeTimer";
import { EssayComparison } from "./EssayComparison";
import {
  TASK1_PROMPTS,
  TASK2_PROMPTS,
  getRandomPrompt,
  type Task1Prompt,
  type Task2Prompt,
} from "@/lib/practice-prompts";
import {
  getChecklistForTask,
  type ChecklistGroup,
} from "@/lib/checklist-data";
import {
  savePracticeSession,
  savePracticeDraft,
  loadPracticeDraft,
  clearPracticeDraft,
  countWords,
  generateSessionId,
} from "@/lib/practice-storage";
import { Article } from "@phosphor-icons/react/dist/csr/Article";
import { Pencil } from "@phosphor-icons/react/dist/csr/Pencil";
import { Shuffle } from "@phosphor-icons/react/dist/csr/Shuffle";
import { ArrowLeft } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowRight } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { CaretRight } from "@phosphor-icons/react/dist/csr/CaretRight";
import { Check } from "@phosphor-icons/react/dist/csr/Check";
import { ClockCounterClockwise } from "@phosphor-icons/react/dist/csr/ClockCounterClockwise";
import { ChartLine } from "@phosphor-icons/react/dist/csr/ChartLine";
import { Timer as TimerIcon } from "@phosphor-icons/react/dist/csr/Timer";
import { X } from "@phosphor-icons/react/dist/csr/X";

type Phase = "mode-select" | "type-select" | "writing" | "results";
type TaskMode = "task1" | "task2";

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 40 : -40,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? -40 : 40,
    opacity: 0,
  }),
};

const TASK1_DURATION = 20;
const TASK2_DURATION = 40;
const TASK1_WORD_TARGET = 150;
const TASK2_WORD_TARGET = 250;

export function PracticeWorkspace() {
  // Core state
  const [phase, setPhase] = useState<Phase>("mode-select");
  const [direction, setDirection] = useState(1);
  const [taskMode, setTaskMode] = useState<TaskMode | null>(null);
  const [selectedPromptId, setSelectedPromptId] = useState<string | null>(null);
  const [essayText, setEssayText] = useState("");
  const [timerRunning, setTimerRunning] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeTaken, setTimeTaken] = useState(0);
  const [checklistScores, setChecklistScores] = useState<
    Record<string, boolean>
  >({});

  // Resume draft on mount
  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const [pendingDraft, setPendingDraft] =
    useState<ReturnType<typeof loadPracticeDraft>>(null);

  useEffect(() => {
    const draft = loadPracticeDraft();
    if (draft && draft.essayText.trim().length > 0) {
      setPendingDraft(draft);
      setShowResumePrompt(true);
    }
  }, []);

  // Auto-save draft every 10s during writing
  const autoSaveRef = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (phase === "writing" && taskMode && selectedPromptId) {
      autoSaveRef.current = setInterval(() => {
        savePracticeDraft({
          taskType: taskMode,
          promptId: selectedPromptId,
          essayText,
          startedAt: startTime ?? Date.now(),
          durationMinutes:
            taskMode === "task1" ? TASK1_DURATION : TASK2_DURATION,
        });
      }, 10000);
    }
    return () => {
      if (autoSaveRef.current) clearInterval(autoSaveRef.current);
    };
  }, [phase, taskMode, selectedPromptId, essayText, startTime]);

  // Navigate phases
  const goTo = useCallback(
    (nextPhase: Phase, dir = 1) => {
      setDirection(dir);
      setPhase(nextPhase);
    },
    [],
  );

  // ─── Handlers ───────────────────────────────────

  const handleResume = () => {
    if (!pendingDraft) return;
    setTaskMode(pendingDraft.taskType);
    setSelectedPromptId(pendingDraft.promptId);
    setEssayText(pendingDraft.essayText);
    setStartTime(Date.now());
    setTimerRunning(true);
    setShowResumePrompt(false);
    setPendingDraft(null);
    goTo("writing", 1);
  };

  const handleDismissResume = () => {
    clearPracticeDraft();
    setShowResumePrompt(false);
    setPendingDraft(null);
  };

  const handleSelectMode = (mode: TaskMode) => {
    setTaskMode(mode);
    setSelectedPromptId(null);
    setEssayText("");
    setTimerRunning(false);
    setStartTime(null);
    goTo("type-select", 1);
  };

  const handleSelectType = (promptId: string | null) => {
    if (taskMode === "task1") {
      const pool = TASK1_PROMPTS;
      const id = promptId ?? getRandomPrompt("task1").id;
      setSelectedPromptId(id);
    } else {
      const pool = TASK2_PROMPTS;
      const id = promptId ?? getRandomPrompt("task2").id;
      setSelectedPromptId(id);
    }
    setEssayText("");
    setTimerRunning(true);
    setStartTime(Date.now());
    goTo("writing", 1);
  };

  const handleSubmit = () => {
    setTimerRunning(false);
    const elapsed = startTime
      ? Math.round((Date.now() - startTime) / 1000)
      : 0;
    setTimeTaken(elapsed);

    // Save to history
    if (taskMode && selectedPromptId) {
      const session = {
        id: generateSessionId(),
        date: new Date().toISOString(),
        taskType: taskMode,
        promptId: selectedPromptId,
        essayText,
        wordCount: countWords(essayText),
        timeTakenSeconds: elapsed,
        checklistScores: {},
      };
      savePracticeSession(session);
      clearPracticeDraft();
    }

    // Init checklist
    const groups = getChecklistForTask(taskMode ?? "task2");
    const initial: Record<string, boolean> = {};
    groups.forEach((g) => g.items.forEach((item) => (initial[item] = false)));
    setChecklistScores(initial);

    goTo("results", 1);
  };

  const handleTimeUp = () => {
    handleSubmit();
  };

  const handleRestart = () => {
    setTaskMode(null);
    setSelectedPromptId(null);
    setEssayText("");
    setChecklistScores({});
    setTimerRunning(false);
    setStartTime(null);
    setTimeTaken(0);
    goTo("mode-select", -1);
  };

  const handleBackFromWriting = () => {
    setTimerRunning(false);
    setEssayText("");
    clearPracticeDraft();
    goTo("type-select", -1);
  };

  const toggleChecklistItem = (item: string) => {
    setChecklistScores((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  // ─── Derived data ───────────────────────────────

  const wordCount = countWords(essayText);
  const wordTarget =
    taskMode === "task1" ? TASK1_WORD_TARGET : TASK2_WORD_TARGET;
  const duration =
    taskMode === "task1" ? TASK1_DURATION : TASK2_DURATION;

  const wordCountColor =
    wordCount >= wordTarget
      ? "text-green-600"
      : wordCount >= wordTarget * 0.7
        ? "text-amber-600"
        : "text-red-500";

  const selectedPrompt =
    taskMode === "task1"
      ? TASK1_PROMPTS.find((p) => p.id === selectedPromptId)
      : TASK2_PROMPTS.find((p) => p.id === selectedPromptId);

  const checklistGroups = taskMode ? getChecklistForTask(taskMode) : [];

  const checklistDone = Object.values(checklistScores).filter(Boolean).length;
  const checklistTotal = Object.keys(checklistScores).length;

  const isTask1 = (p: unknown): p is Task1Prompt =>
    taskMode === "task1";

  // ─── Render ─────────────────────────────────────

  const renderPhase = () => {
    switch (phase) {
      case "mode-select":
        return renderModeSelect();
      case "type-select":
        return renderTypeSelect();
      case "writing":
        return renderWriting();
      case "results":
        return renderResults();
    }
  };

  // --- Mode Select ---
  const renderModeSelect = () => (
    <motion.div
      key="mode-select"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="mb-2">
        <Link
          href="/writing"
          className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-blue-500 transition-colors"
        >
          <ArrowLeft size={14} />
          写作备考
        </Link>
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-slate-900">计时写作练习</h2>
        <p className="mt-2 text-sm text-slate-500 text-chinese">
          模拟真实 IELTS 考试环境，限时写作 + 自评清单。选择你要练习的任务类型。
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <button
          onClick={() => handleSelectMode("task1")}
          className="group rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all hover:border-blue-300 hover:shadow-md hover:-translate-y-0.5"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 group-hover:bg-blue-200 transition-colors">
            <ChartLine size={24} weight="duotone" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900">
            Task 1 — 图表作文
          </h3>
          <p className="mt-1 text-sm text-slate-500 text-chinese">
            描述图表数据（折线图、柱状图、饼图、表格、流程图、地图、混合图）
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              <TimerIcon size={12} className="inline mr-1" />
              20 分钟
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              150+ 词
            </span>
          </div>
        </button>

        <button
          onClick={() => handleSelectMode("task2")}
          className="group rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all hover:border-orange-300 hover:shadow-md hover:-translate-y-0.5"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-600 group-hover:bg-orange-200 transition-colors">
            <Pencil size={24} weight="duotone" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900">
            Task 2 — 议论文
          </h3>
          <p className="mt-1 text-sm text-slate-500 text-chinese">
            议论文写作（观点型、讨论型、优劣势型、问题解决型、双问题型、权衡型、正负面型）
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              <TimerIcon size={12} className="inline mr-1" />
              40 分钟
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              250+ 词
            </span>
          </div>
        </button>
      </div>
    </motion.div>
  );

  // --- Type Select ---
  const renderTypeSelect = () => {
    const prompts = taskMode === "task1" ? TASK1_PROMPTS : TASK2_PROMPTS;

    return (
      <motion.div
        key="type-select"
        custom={direction}
        variants={slideVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <div className="mb-2 flex items-center gap-1.5 text-sm text-slate-400">
          <Link href="/writing" className="hover:text-blue-500 transition-colors">
            写作备考
          </Link>
          <CaretRight size={10} weight="bold" className="text-slate-300" />
          <button
            onClick={() => goTo("mode-select", -1)}
            className="hover:text-blue-500 transition-colors"
          >
            计时写作练习
          </button>
          <CaretRight size={10} weight="bold" className="text-slate-300" />
          <span className="font-medium text-slate-700">选择题目</span>
        </div>

        <h2 className="text-xl font-semibold text-slate-900">
          {taskMode === "task1" ? "选择图表类型" : "选择题型"}
        </h2>
        <p className="mt-1 text-sm text-slate-500 text-chinese">
          选择你要练习的具体题型，或让系统随机出题
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {prompts.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelectType(p.id)}
              className="rounded-xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-blue-300 hover:shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                  {taskMode === "task1" ? (
                    <ChartLine size={16} weight="duotone" />
                  ) : (
                    <Pencil size={16} weight="duotone" />
                  )}
                </div>
                <span className="text-sm font-medium text-slate-800">
                  {p.label}
                </span>
              </div>
            </button>
          ))}

          {/* Random card */}
          <button
            onClick={() => handleSelectType(null)}
            className="rounded-xl border-2 border-dashed border-blue-300 bg-blue-50/30 p-4 text-left transition-all hover:border-blue-400 hover:bg-blue-50/50"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 text-blue-500">
                <Shuffle size={16} weight="duotone" />
              </div>
              <span className="text-sm font-medium text-blue-700">
                随机题目
              </span>
            </div>
          </button>
        </div>
      </motion.div>
    );
  };

  // --- Writing ---
  const renderWriting = () => (
    <motion.div
      key="writing"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Breadcrumb nav */}
      <div className="mb-4 flex items-center gap-1.5 text-sm text-slate-400">
        <Link href="/writing" className="hover:text-blue-500 transition-colors">
          写作备考
        </Link>
        <CaretRight size={10} weight="bold" className="text-slate-300" />
        <button
          onClick={() => goTo("mode-select", -1)}
          className="hover:text-blue-500 transition-colors"
        >
          计时写作练习
        </button>
        <CaretRight size={10} weight="bold" className="text-slate-300" />
        <button
          onClick={handleBackFromWriting}
          className="hover:text-blue-500 transition-colors"
        >
          选择题目
        </button>
        <CaretRight size={10} weight="bold" className="text-slate-300" />
        <span className="font-medium text-slate-700">写作中</span>
      </div>

      {/* Prompt */}
      <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 mb-6">
        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
          考试题目
        </p>
        <p className="text-sm leading-relaxed text-slate-700 text-chinese whitespace-pre-line">
          {selectedPrompt?.prompt}
          <Annotations scope={"writing-" + selectedPromptId} />
        </p>
        {selectedPrompt && isTask1(selectedPrompt) && selectedPrompt.imageUrl && (
          <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3">
            <img
              src={basePath(selectedPrompt.imageUrl)}
              alt={selectedPrompt.imageAlt ?? "Chart"}
              className="mx-auto max-w-md w-full rounded-lg h-auto"
            />
          </div>
        )}
      </div>

      {/* Timer + Word Count Bar */}
      <div className="flex items-center justify-between mb-4">
        <PracticeTimer
          durationMinutes={duration}
          running={timerRunning}
          onTimeUp={handleTimeUp}
        />
        <span
          className={`text-sm font-mono font-semibold tabular-nums ${wordCountColor}`}
        >
          {wordCount} / {wordTarget}+ 词
        </span>
      </div>

      {/* Textarea */}
      <Textarea
        placeholder={
          taskMode === "task1"
            ? "在此写作...（Task 1 建议 150 词以上）"
            : "在此写作...（Task 2 建议 250 词以上）"
        }
        rows={taskMode === "task1" ? 16 : 20}
        value={essayText}
        onChange={(e) => setEssayText(e.target.value)}
        className="font-serif"
      />

      {/* Bottom Bar */}
      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={handleBackFromWriting}
          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft size={14} />
          重新选择
        </button>
        <button
          onClick={handleSubmit}
          disabled={essayText.trim().length === 0}
          className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition-colors disabled:opacity-40 disabled:pointer-events-none active:scale-[0.97]"
        >
          提交并自评
          <ArrowRight size={16} />
        </button>
      </div>
    </motion.div>
  );

  // --- Results ---
  const renderResults = () => (
    <motion.div
      key="results"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="mb-4 flex items-center gap-1.5 text-sm text-slate-400">
        <Link href="/writing" className="hover:text-blue-500 transition-colors">
          写作备考
        </Link>
        <CaretRight size={10} weight="bold" className="text-slate-300" />
        <button
          onClick={handleRestart}
          className="hover:text-blue-500 transition-colors"
        >
          计时写作练习
        </button>
        <CaretRight size={10} weight="bold" className="text-slate-300" />
        <span className="font-medium text-slate-700">练习完成</span>
      </div>

      <h2 className="text-xl font-semibold text-slate-900">练习完成</h2>
      <p className="mt-1 text-sm text-slate-500 text-chinese">
        查看你的写作统计并完成自我评估
      </p>

      {/* Stats */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <p className="text-xs text-slate-400 uppercase tracking-wider">
            字数
          </p>
          <p
            className={`mt-1 text-2xl font-bold font-mono tabular-nums ${
              wordCount >= wordTarget ? "text-green-600" : "text-red-500"
            }`}
          >
            {wordCount}
          </p>
          <p className="text-xs text-slate-400">目标 {wordTarget}+</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <p className="text-xs text-slate-400 uppercase tracking-wider">
            用时
          </p>
          <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-800">
            {Math.floor(timeTaken / 60)}:{(timeTaken % 60)
              .toString()
              .padStart(2, "0")}
          </p>
          <p className="text-xs text-slate-400">
            限时 {duration} 分钟
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
          <p className="text-xs text-slate-400 uppercase tracking-wider">
            速度
          </p>
          <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-800">
            {timeTaken > 0
              ? Math.round((wordCount / timeTaken) * 60)
              : "-"}
          </p>
          <p className="text-xs text-slate-400">
            词/分钟
          </p>
        </div>
      </div>

      {/* Essay Comparison */}
      <EssayComparison
        userEssay={essayText}
        modelAnswer={selectedPrompt?.modelAnswer ?? ""}
        userWordCount={wordCount}
        modelWordCount={countWords(selectedPrompt?.modelAnswer ?? "")}
        band={selectedPrompt?.band}
        source={selectedPrompt?.source}
      />

      {/* 作文精批 CTA */}
      <div className="mt-8 rounded-xl border border-orange-200 bg-gradient-to-br from-orange-50 to-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">需要专业反馈？</h3>
            <p className="mt-0.5 text-xs text-slate-500 text-chinese">
              提交你的作文，获得基于四项评分标准（TR/CC/LR/GRA）的详细批改和建议
            </p>
          </div>
          <Link
            href="/services/writing"
            className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-600 transition-colors flex-shrink-0"
          >
            作文精批
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Self-evaluation Checklist */}
      <div className="mt-8">
        <h3 className="text-base font-semibold text-slate-900">自我评估清单</h3>
        <p className="mt-1 text-sm text-slate-500 text-chinese">
          对照检查，勾选你已完成的项目
        </p>

        <div className="mt-4 space-y-6">
          {checklistGroups.map((group) => {
            const doneInGroup = group.items.filter(
              (item) => checklistScores[item],
            ).length;

            const colorMap = {
              green: "border-l-green-400",
              blue: "border-l-blue-400",
              purple: "border-l-purple-400",
            };

            return (
              <div
                key={group.label}
                className={`rounded-xl border border-slate-200 bg-white p-4 border-l-4 ${colorMap[group.color]}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-slate-800">
                    {group.label}
                  </h4>
                  <span className="text-xs text-slate-400">
                    {doneInGroup}/{group.items.length}
                  </span>
                </div>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <button
                        onClick={() => toggleChecklistItem(item)}
                        className="flex items-start gap-2.5 text-left w-full"
                      >
                        <span
                          className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded border-2 transition-colors mt-0.5 ${
                            checklistScores[item]
                              ? "bg-green-500 border-green-500"
                              : "border-slate-300 hover:border-slate-400"
                          }`}
                        >
                          {checklistScores[item] && (
                            <Check size={12} weight="bold" className="text-white" />
                          )}
                        </span>
                        <span
                          className={`text-sm leading-relaxed ${
                            checklistScores[item]
                              ? "text-slate-500 line-through"
                              : "text-slate-700"
                          }`}
                        >
                          {item}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Checklist Score Summary */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
        <p className="text-sm text-slate-500">
          自我评估完成度：
          <span className="font-semibold text-slate-800">
            {" "}
            {checklistDone} / {checklistTotal}{" "}
          </span>
          {checklistTotal > 0 &&
            `(${Math.round((checklistDone / checklistTotal) * 100)}%)`}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          onClick={handleRestart}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition-colors active:scale-[0.97]"
        >
          <ClockCounterClockwise size={16} />
          再练一次
        </button>
        <Link
          href={selectedPrompt?.contentPageUrl ?? (taskMode === "task1" ? "/writing/task1" : "/writing/task2")}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <Article size={16} />
          查看范文参考
        </Link>
      </div>
    </motion.div>
  );

  return (
    <div>
      {/* Resume prompt */}
      {showResumePrompt && (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-amber-800">
                发现未完成的练习
              </h3>
              <p className="mt-0.5 text-xs text-amber-600 text-chinese">
                {pendingDraft?.taskType === "task1"
                  ? "Task 1 图表作文"
                  : "Task 2 议论文"}{" "}
                — 已写 {countWords(pendingDraft?.essayText ?? "")} 词
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={handleResume}
                className="rounded-full bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600 transition-colors"
              >
                继续
              </button>
              <button
                onClick={handleDismissResume}
                className="rounded-full p-1.5 text-amber-400 hover:text-amber-600 hover:bg-amber-100 transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait" custom={direction}>
        {renderPhase()}
      </AnimatePresence>
    </div>
  );
}
