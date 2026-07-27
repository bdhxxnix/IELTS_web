export default function Loading() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500/30 border-t-blue-500" />
        <p className="text-sm text-slate-400">加载中...</p>
      </div>
    </div>
  );
}
