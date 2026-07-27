"use client";

import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/shared/Button";
import { Microphone, Stop, Play, Trash } from "@phosphor-icons/react";

interface AudioRecorderProps {
  onRecordingComplete: (durationMs: number) => void;
  maxDuration?: number; // seconds
}

export function AudioRecorder({
  onRecordingComplete,
  maxDuration = 90,
}: AudioRecorderProps) {
  const [state, setState] = useState<"idle" | "recording" | "recorded">("idle");
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const audioUrlRef = useRef<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported("audio/webm")
          ? "audio/webm"
          : "audio/mp4",
      });
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current);
        const url = URL.createObjectURL(blob);
        audioUrlRef.current = url;
        stream.getTracks().forEach((t) => t.stop());
        onRecordingComplete(duration);
        setState("recorded");
      };

      recorder.start();
      setState("recording");
      setDuration(0);

      // Timer
      const startTime = Date.now();
      timerRef.current = setInterval(() => {
        const elapsed = Math.round((Date.now() - startTime) / 1000);
        setDuration(elapsed);
        if (elapsed >= maxDuration) {
          recorder.stop();
          if (timerRef.current) clearInterval(timerRef.current);
        }
      }, 200);
    } catch {
      alert("无法访问麦克风，请检查浏览器权限设置。");
    }
  }, [maxDuration, onRecordingComplete, duration]);

  const stopRecording = useCallback(() => {
    mediaRecorderRef.current?.stop();
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const playRecording = useCallback(() => {
    if (!audioUrlRef.current) return;
    if (!audioRef.current) {
      audioRef.current = new Audio(audioUrlRef.current);
      audioRef.current.onended = () => setIsPlaying(false);
    }
    audioRef.current.play();
    setIsPlaying(true);
  }, []);

  const stopPlayback = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const reset = useCallback(() => {
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    audioUrlRef.current = null;
    audioRef.current = null;
    setState("idle");
    setDuration(0);
    setIsPlaying(false);
  }, []);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      {state === "idle" && (
        <div className="flex flex-col items-center gap-4 py-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <Microphone size={32} weight="duotone" />
          </div>
          <p className="text-sm text-slate-500">
            点击下方按钮开始录制（最长{maxDuration}秒）
          </p>
          <Button variant="primary" onClick={startRecording}>
            开始录制
          </Button>
        </div>
      )}

      {state === "recording" && (
        <div className="flex flex-col items-center gap-4 py-8">
          {/* Live waveform simulation */}
          <div className="flex h-16 items-end gap-0.5">
            {Array.from({ length: 20 }).map((_, i) => {
              const h = 20 + Math.random() * 60;
              return (
                <div
                  key={i}
                  className="w-1.5 rounded-full bg-red-500 animate-pulse"
                  style={{
                    height: `${h}%`,
                    animationDelay: `${i * 50}ms`,
                  }}
                />
              );
            })}
          </div>
          <p className="font-mono text-2xl font-bold text-slate-900">
            {duration}s
          </p>
          <p className="text-sm text-slate-500">录制中...</p>
          <Button variant="cta" onClick={stopRecording}>
            <Stop size={18} weight="fill" className="mr-2" />
            停止录制
          </Button>
        </div>
      )}

      {state === "recorded" && (
        <div className="flex flex-col items-center gap-4 py-8">
          {/* Static waveform */}
          <div className="flex h-12 items-end gap-0.5">
            {Array.from({ length: 32 }).map((_, i) => {
              const heights = [
                30, 60, 45, 80, 55, 90, 70, 95, 50, 85, 65, 40, 75, 55, 88,
                100, 60, 45, 70, 85, 50, 65, 80, 55, 90, 70, 40, 60, 75, 50,
                85, 55,
              ];
              return (
                <div
                  key={i}
                  className="flex-1 rounded-full bg-blue-500"
                  style={{
                    height: `${heights[i]}%`,
                    opacity: 0.3 + heights[i] / 200,
                  }}
                />
              );
            })}
          </div>
          <p className="font-mono text-lg font-semibold text-slate-900">
            录制完成 | 时长: {duration}秒
          </p>
          <div className="flex gap-3">
            <Button
              variant={isPlaying ? "secondary" : "primary"}
              size="sm"
              onClick={isPlaying ? stopPlayback : playRecording}
            >
              <Play size={18} weight="fill" className="mr-1.5" />
              {isPlaying ? "停止播放" : "播放录音"}
            </Button>
            <Button variant="ghost" size="sm" onClick={reset}>
              <Trash size={18} className="mr-1.5" />
              重新录制
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
