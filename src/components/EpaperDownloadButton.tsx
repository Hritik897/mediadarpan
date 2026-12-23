"use client";

import React, { useState } from "react";
import { FileDown, Printer } from "lucide-react";

export function EpaperDownloadButton({ fileDate }: { fileDate: string }) {
  const [downloading, setDownloading] = useState(false);

  async function handleDownload() {
    setDownloading(true);
    try {
      const res = await fetch("/api/epaper/pdf");
      if (!res.ok) {
        alert("Unable to generate PDF right now. Opening print dialog instead.");
        window.print();
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `the-international-post-${fileDate}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      window.print();
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
      <button
        type="button"
        onClick={handleDownload}
        disabled={downloading}
        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-[#D42620] hover:bg-[#b51f1a] text-white px-4 py-2 text-[12px] font-sans font-bold uppercase tracking-wider transition-colors disabled:opacity-60"
      >
        <FileDown className="w-4 h-4" />
        {downloading ? "Preparing PDF..." : "Download PDF"}
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center justify-center gap-1.5 border border-[#111111] bg-white hover:bg-[#111111] hover:text-white text-[#111111] px-3 py-2 text-[12px] font-sans font-bold uppercase tracking-wider transition-colors"
      >
        <Printer className="w-4 h-4" />
        <span className="hidden sm:inline">Print</span>
      </button>
    </div>
  );
}
