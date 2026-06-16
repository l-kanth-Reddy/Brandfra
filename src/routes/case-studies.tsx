import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { caseStudies } from "@/lib/site-data";
import { PdfModal } from "@/components/PdfModal";
import { FileText } from "lucide-react";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies — Brandfra" },
      { name: "description", content: "Real campaigns, real businesses, real growth. Explore Brandfra's case studies in SaaS, IT services, scheduling software, and career services." },
      { property: "og:title", content: "Case Studies — Brandfra" },
      { property: "og:description", content: "Proven results across SaaS, IT services, and career services." },
      { property: "og:url", content: "https://www.brandfra.com/case-studies" },
    ],
    links: [{ rel: "canonical", href: "https://www.brandfra.com/case-studies" }],
  }),
  component: CasePage,
});

function CasePage() {
  const [pdf, setPdf] = useState<{ url: string; title: string } | null>(null);
  return (
    <SiteLayout>
      <section className="hero-grad py-16 lg:py-14">
        <div className="container-page text-center max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-brand font-bold">Case Studies</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold">Proven Results</h1>
          <p className="mt-4 text-muted-foreground">Click any case study to open the full PDF report in a popup.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="container-page grid md:grid-cols-2 gap-6">
          {caseStudies.map((c) => (
            <article key={c.name} className="bg-white rounded-2xl border border-border p-7 hover:shadow-xl hover:-translate-y-1 transition">
              <div className="flex items-center gap-2 text-xs">
                <span className="bg-brand-soft text-brand font-bold px-2 py-1 rounded">{c.category}</span>
                <span className="text-muted-foreground">Case Study #{c.n}</span>
              </div>
              <h2 className="mt-4 text-2xl font-extrabold">{c.name}</h2>
              <p className="text-sm text-muted-foreground">{c.tag}</p>
              <div className="mt-5 grid grid-cols-3 gap-3 border-y border-border py-5">
                {c.stats.map((st) => (
                  <div key={st.label}>
                    <p className="text-xl font-extrabold text-brand">{st.value}</p>
                    <p className="text-[11px] text-muted-foreground uppercase tracking-wide">{st.label}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => setPdf({ url: c.pdf, title: `${c.name} — Case Study` })} className="btn-primary mt-5 w-full">
                <FileText className="size-4"/> View Case Study PDF
              </button>
            </article>
          ))}
        </div>
      </section>
      {pdf && <PdfModal {...pdf} onClose={() => setPdf(null)} />}
    </SiteLayout>
  );
}
