import { X, Download } from "lucide-react";
import { useEffect } from "react";

export function PdfModal({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-border">
          <h3 className="font-semibold truncate">{title}</h3>
          <div className="flex items-center gap-2">
            <a href={url} download className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full bg-brand-soft text-brand hover:bg-brand hover:text-white transition">
              <Download className="size-4"/> Download
            </a>
            <button onClick={onClose} className="size-9 grid place-items-center rounded-full hover:bg-muted" aria-label="Close"><X/></button>
          </div>
        </div>
        <iframe src={url} title={title} className="flex-1 w-full" />
      </div>
    </div>
  );
}
