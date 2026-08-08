"use client";

import { motion } from "motion/react";
import { Button } from "@/components/shared/Button";
import { ArrowRight, Sparkle } from "@phosphor-icons/react";

const BG_IMAGE =
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1920&auto=format&fit=crop";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden pt-16">
      {/* Full background image */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url(${BG_IMAGE})`,
          backgroundPosition: "center 70%",
        }}
      />

      {/* Subtle overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/75 via-slate-950/55 to-slate-950/30" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-8 pb-8 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-sm">
            <Sparkle size={14} weight="fill" className="text-amber-300" />
            <span className="text-xs font-medium tracking-[0.08em] text-white/90 uppercase">
              雅思冲刺 6.5 - 7.5
            </span>
          </div>

          {/* Headline — 12 chars */}
          <h1 className="mt-6 text-4xl font-bold tracking-[-0.02em] text-white leading-[1.15] lg:text-5xl lg:leading-[1.12]">
            找到你的
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400">
              {" "}卡分点
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-white/75 lg:text-lg">
            8 分钟免费诊断，看清你的真实短板。
            <br />
            把有限的时间，用在最需要提升的地方。
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="cta" size="lg" href="/assessment">
              免费诊断
              <ArrowRight size={18} className="ml-1" />
            </Button>
            <Button variant="secondary" size="lg" href="/services/one-to-one">
              一对一辅导
            </Button>
          </div>
          <p className="mt-3 text-sm text-white/50">
            写作 / 口语诊断 · 个性化改进建议
          </p>
        </motion.div>
      </div>
    </section>
  );
}
