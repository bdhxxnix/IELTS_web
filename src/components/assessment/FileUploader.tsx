"use client";

import { useState, useCallback, useRef } from "react";
import { Upload, File, X } from "@phosphor-icons/react";
import { cn } from "@/lib/utils/cn";

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  validateFile?: (file: File) => Promise<string>;
  accept?: string;
  maxSizeMB?: number;
  label?: string;
}

export function FileUploader({
  onFileSelect,
  validateFile,
  accept = ".pdf,.docx,.txt",
  maxSizeMB = 10,
  label = "上传文件",
}: FileUploaderProps) {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selection = useRef(0);
  const validateAndSet = useCallback(
    async (file: File) => {
      const version = ++selection.current;
      setError(null);
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`文件大小不能超过${maxSizeMB}MB`);
        return;
      }
      if (validateFile) {
        const problem = await validateFile(file);
        if (version !== selection.current) return;
        if (problem) {
          setError(problem);
          return;
        }
      }
      setSelectedFile(file);
      onFileSelect(file);
    },
    [maxSizeMB, onFileSelect, validateFile],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) validateAndSet(file);
    },
    [validateAndSet],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) validateAndSet(file);
    },
    [validateAndSet],
  );

  const removeFile = useCallback(() => {
    selection.current++;
    setSelectedFile(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  }, []);

  if (selectedFile) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50/50 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
          <File size={20} weight="duotone" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="truncate text-sm font-medium text-slate-900">
            {selectedFile.name}
          </p>
          <p className="text-xs text-slate-500">
            {(selectedFile.size / 1024).toFixed(1)} KB
          </p>
        </div>
        <button
          type="button" aria-label="移除文件" onClick={removeFile}
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
        >
          <X size={18} />
        </button>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-colors",
          dragOver
            ? "border-blue-400 bg-blue-50/50"
            : "border-slate-300 hover:border-blue-300 hover:bg-slate-50",
        )}
      >
        <div className="flex flex-col items-center gap-3">
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-full transition-colors",
              dragOver ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-400",
            )}
          >
            <Upload size={24} weight="duotone" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-700">{label}</p>
            <p className="mt-1 text-xs text-slate-400">
              支持 PDF、DOCX、TXT 格式，最大 {maxSizeMB}MB
            </p>
          </div>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          className="hidden"
        />
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
