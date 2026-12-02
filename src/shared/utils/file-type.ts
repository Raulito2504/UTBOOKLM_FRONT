/** "PDF", "PPTX", "MD" from the file name's extension; the MIME type decides when the name has none. */
export function fileTypeOf(fileName: string, mimeType: string | null): string {
  const extension = fileName.split(".").pop();
  if (extension && extension !== fileName) return extension.toUpperCase();
  return mimeType?.includes("presentation") ? "PPTX" : "PDF";
}
