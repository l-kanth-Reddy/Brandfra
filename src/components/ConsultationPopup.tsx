import { useEffect, useState } from "react";
import { X, Phone, ArrowRight } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitLead } from "@/lib/api/contact.functions";
import { brand } from "@/lib/site-data";

export function ConsultationPopup() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const submit = useServerFn(submitLead);

  useEffect(() => {
    if (dismissed) return;
    const id = setInterval(() => setOpen(true), 20000);
    return () => clearInterval(id);
  }, [dismissed]);

  function close() { setOpen(false); setDismissed(true); }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const fd = new FormData(e.currentTarget);
    try {
      const res = await submit({ data: {
        firstName: String(fd.get("name") || ""),
        lastName: "",
        phone: String(fd.get("phone") || ""),
        email: String(fd.get("email") || ""),
        company: "",
        message: "",
        source: "popup-20s",
      }});
      setStatus(res.ok ? "ok" : "error");
      if (res.ok) setTimeout(close, 1800);
    } catch { setStatus("error"); }
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-black/50 p-4 animate-in fade-in">
      <div className="w-full max-w-md bg-white rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-brand text-white p-5 flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold">Book a Free Consultation</h3>
            <p className="text-xs text-white/85 mt-0.5">30-min strategy call — no commitment</p>
          </div>
          <button onClick={close} aria-label="Close" className="text-white/90 hover:text-white"><X className="size-5"/></button>
        </div>
        <form onSubmit={onSubmit} className="p-5 space-y-3">
          <input name="name" required placeholder="Your Name" className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"/>
          <input name="phone" required type="tel" placeholder="Phone Number" className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"/>
          <input name="email" required type="email" placeholder="Email Address" className="w-full rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand"/>
          <button disabled={status === "loading"} className="btn-primary w-full disabled:opacity-60">
            {status === "ok" ? "Sent ✓" : status === "loading" ? "Sending…" : <>Get My Free Consultation <ArrowRight className="size-4"/></>}
          </button>
          <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1"><Phone className="size-3.5"/> Prefer to call? {brand.phone}</p>
        </form>
      </div>
    </div>
  );
}
