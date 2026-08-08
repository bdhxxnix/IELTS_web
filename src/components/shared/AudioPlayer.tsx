"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, SpeakerHigh, SpeakerX } from "@phosphor-icons/react";
import { cn } from "@/lib/utils/cn";

/** Prepend basePath if configured (for GitHub Pages subdirectory deployment) */
function resolveSrc(path: string): string {
  // In the browser, detect if we're under a basePath
  if (typeof window !== "undefined") {
    const pathname = window.location.pathname;
    if (pathname.startsWith("/IELTS_web")) {
      return `/IELTS_web${path}`;
    }
  }
  return path;
}

interface AudioPlayerProps {
  src: string;                        // audio file path relative to public/ (e.g. "/audio/file.mp3")
  title?: string;
  className?: string;
  onTimeUpdate?: (currentTime: number) => void;
}

export function AudioPlayer({ src, title, className, onTimeUpdate }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audioReady, setAudioReady] = useState(false);

  // Reset state when src changes
  useEffect(() => {
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setError(null);
    setAudioReady(false);
  }, [src]);

  const handleLoadedMetadata = useCallback(() => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
      setAudioReady(true);
    }
  }, []);

  const handleTimeUpdate = useCallback(() => {
    if (audioRef.current) {
      const t = audioRef.current.currentTime;
      setCurrentTime(t);
      onTimeUpdate?.(t);
    }
  }, [onTimeUpdate]);

  const handleEnded = useCallback(() => {
    setPlaying(false);
  }, []);

  const handleError = useCallback(() => {
    setError("音频文件加载失败。请确认文件已放入 /public/audio/ 目录中。");
    setAudioReady(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (!audioRef.current || !audioReady) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        setError("播放失败，请检查音频文件格式。");
      });
    }
    setPlaying(!playing);
  }, [playing, audioReady]);

  const skip = useCallback((seconds: number) => {
    if (audioRef.current && audioReady) {
      audioRef.current.currentTime = Math.max(0, Math.min(duration, audioRef.current.currentTime + seconds));
    }
  }, [duration, audioReady]);

  const toggleMute = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.muted = !muted;
      setMuted(!muted);
    }
  }, [muted]);

  const seek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current && audioReady) {
      const t = parseFloat(e.target.value);
      audioRef.current.currentTime = t;
      setCurrentTime(t);
    }
  }, [audioReady]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className={cn("rounded-xl border border-slate-200 bg-white p-4", className)}>
      <audio
        ref={audioRef}
        src={resolveSrc(src)}
        preload="metadata"
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onError={handleError}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {title && (
        <p className="mb-3 text-sm font-semibold text-slate-700">{title}</p>
      )}

      {error ? (
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-3">
          <p className="text-sm text-amber-700">{error}</p>
          <p className="mt-1 text-xs text-amber-500">
            参考 public/audio/README.md 了解如何添加音频文件
          </p>
        </div>
      ) : (
        <>
          {/* Progress bar */}
          <div className="mb-3">
            <input
              type="range"
              min={0}
              max={duration || 0}
              value={currentTime}
              onChange={seek}
              disabled={!audioReady}
              className="w-full h-1.5 rounded-full bg-slate-200 appearance-none cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5
                [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:shadow-sm
                disabled:opacity-40 disabled:cursor-not-allowed"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {/* Skip back 10s */}
              <button
                onClick={() => skip(-10)}
                disabled={!audioReady}
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30"
              >
                <SkipBack size={18} weight="fill" />
              </button>

              {/* Play/Pause */}
              <button
                onClick={togglePlay}
                disabled={!audioReady}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-500 text-white transition-all hover:bg-blue-600 active:scale-[0.97] disabled:opacity-30 shadow-sm"
              >
                {playing ? (
                  <Pause size={22} weight="fill" />
                ) : (
                  <Play size={22} weight="fill" className="ml-0.5" />
                )}
              </button>

              {/* Skip forward 10s */}
              <button
                onClick={() => skip(10)}
                disabled={!audioReady}
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30"
              >
                <SkipForward size={18} weight="fill" />
              </button>
            </div>

            {/* Time display */}
            <div className="font-mono text-sm text-slate-500">
              <span className={audioReady ? "text-slate-700" : "text-slate-300"}>
                {formatTime(currentTime)}
              </span>
              <span className="mx-1 text-slate-300">/</span>
              <span className="text-slate-400">
                {audioReady ? formatTime(duration) : "--:--"}
              </span>
            </div>

            {/* Mute */}
            <button
              onClick={toggleMute}
              disabled={!audioReady}
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30"
            >
              {muted ? <SpeakerX size={18} weight="fill" /> : <SpeakerHigh size={18} weight="fill" />}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
