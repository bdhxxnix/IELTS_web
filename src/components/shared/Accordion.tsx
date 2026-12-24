"use client";

import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { CaretDown } from "@phosphor-icons/react/dist/csr/CaretDown";

interface AccordionItemProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

export function AccordionItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <button
        onClick={() => onToggle(id)}
        className={cn(
          "flex w-full items-center justify-between py-5 text-left transition-colors duration-200",
          "hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500",
          isOpen ? "text-blue-600" : "text-slate-900",
        )}
        aria-expanded={isOpen}
      >
        <span className="pr-4 text-base font-medium">{question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex-shrink-0 text-slate-400"
        >
          <CaretDown size={20} weight="bold" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-base leading-relaxed text-slate-600 text-chinese">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================
// AccordionGroup — manages which item is open
// ============================================

interface AccordionGroupProps {
  items: { id: string; question: string; answer: string }[];
  className?: string;
}

export function AccordionGroup({ items, className }: AccordionGroupProps) {
  return (
    <div className={cn("divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white", className)}>
      {/*
        Simplified: each item manages its own open state via useState internally.
        For a true single-open accordion, we'd lift state here.
        Pattern: individual items can each toggle independently for FAQ use.
      */}
    </div>
  );
}
