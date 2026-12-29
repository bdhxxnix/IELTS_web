const types = {
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  txt: "text/plain",
};

// Only a local format check. The assessment stores the filename, not the file.
export async function validateWritingFile(file: File) {
  const extension = /\.(pdf|docx|txt)$/i.exec(file.name)?.[1].toLowerCase() as keyof typeof types | undefined;
  if (!extension || (file.type && file.type !== types[extension])) return "请选择 PDF、DOCX 或 TXT 文件。";
  if (!file.size) return "文件为空，请重新选择。";
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const content = new TextDecoder("utf-8", { fatal: extension === "txt" }).decode(bytes);
    if (extension === "pdf" && content.startsWith("%PDF-")) return "";
    if (extension === "docx" && content.startsWith("PK\x03\x04") &&
        content.includes("[Content_Types].xml") && content.includes("word/document.xml")) return "";
    if (extension === "txt" && content.trim() && !content.includes("\0") && !content.startsWith("%PDF-")) return "";
  } catch {
    return "无法读取文件，TXT 请使用 UTF-8 编码。";
  }
  return "文件内容与格式不符，请检查后重试。";
}
