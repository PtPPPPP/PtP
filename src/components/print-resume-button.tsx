"use client";

export function PrintResumeButton() {
  return (
    <button
      className="button button--secondary resume-print"
      onClick={() => window.print()}
    >
      打印 / 保存 PDF
    </button>
  );
}
