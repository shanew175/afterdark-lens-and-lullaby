"use client";

export default function SavePdfButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden inline-flex items-center gap-2.5 border border-[#D99B52]/55 bg-[#111114] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors duration-200 hover:border-[#D99B52] hover:bg-[#D99B52]/10"
    >
      <svg
        aria-hidden="true"
        className="h-3.5 w-3.5 text-[#D99B52]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 9V2h12v7" />
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <rect x="6" y="14" width="12" height="8" />
      </svg>
      <span>Save as PDF</span>
    </button>
  );
}
