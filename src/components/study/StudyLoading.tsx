export function StudyLoading({ label = "正在加载试题" }: { label?: string }) {
  return <span className="study-loading" role="status">{label}</span>;
}
