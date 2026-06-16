import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { submitLead } from "@/lib/api/contact.functions";

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const submit = useServerFn(submitLead);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading"); setError(null);
    const fd = new FormData(e.currentTarget);
    const data = {
      firstName: String(fd.get("firstName") || ""),
      lastName: String(fd.get("lastName") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      company: String(fd.get("company") || ""),
      message: String(fd.get("message") || ""),
      source: "website-contact",
    };
    try {
      const res = await submit({ data });
      if (res.ok) {
        setStatus("ok");
        e.currentTarget.reset();
      } else {
        setStatus("error"); setError(res.error || "Something went wrong");
      }
    } catch (err) {
      setStatus("error"); setError("Please check the form and try again.");
    }
  }

  if (status === "ok") {
    return (
      <div className="bg-white border border-border rounded-2xl p-8 text-center">
        <div className="size-14 mx-auto rounded-full bg-success/10 text-success grid place-items-center mb-4">
          <CheckCircle2 className="size-7"/>
        </div>
        <h3 className="text-xl font-bold">Thanks — we've got your details!</h3>
        <p className="mt-2 text-muted-foreground">Our team will reach out within 24 hours.</p>
        <button onClick={() => setStatus("idle")} className="mt-5 btn-outline">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="bg-white border-2 border-border rounded-2xl p-6 sm:p-8 shadow-xl">
      {!compact && (
        <>
          <h3 className="text-2xl font-extrabold text-foreground">Book Free Consultation</h3>
          <p className="mt-1 text-sm text-foreground/70">Fill in your details and we'll be in touch shortly.</p>
        </>
      )}
      <div className="mt-5 grid sm:grid-cols-2 gap-4">
        <Field name="firstName" label="First Name" required placeholder="John" />
        <Field name="lastName" label="Last Name" placeholder="Doe" />
        <Field name="phone" label="Phone Number" required type="tel" placeholder="+91 98765 43210" />
        <Field name="email" label="Email Address" required type="email" placeholder="you@company.com" />
        <div className="sm:col-span-2"><Field name="company" label="Company / Website" placeholder="Acme Inc." /></div>
        <div className="sm:col-span-2">
          <label className="text-sm font-bold text-foreground">How can we help?</label>
          <textarea name="message" rows={4} placeholder="Tell us about your goals…" className="mt-1.5 w-full rounded-xl border-2 border-input bg-white px-4 py-3 text-[15px] text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15 transition" />
        </div>
      </div>
      {error && <p className="mt-3 text-sm text-destructive font-medium">{error}</p>}
      <button disabled={status === "loading"} className="btn-primary w-full mt-6 disabled:opacity-60">
        {status === "loading" ? "Sending…" : "Book Free Consultation"} <ArrowRight className="size-4"/>
      </button>
    </form>
  );
}

function Field({ name, label, type = "text", required, placeholder }: { name: string; label: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="text-sm font-bold text-foreground">{label}{required && <span className="text-destructive"> *</span>}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border-2 border-input bg-white px-4 py-3 text-[15px] text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/15 transition"
      />
    </div>
  );
}

