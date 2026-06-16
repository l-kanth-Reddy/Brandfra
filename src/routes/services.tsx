import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { services } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Brandfra" },
      { name: "description", content: "Branding, SEO, content strategy, performance marketing, lead generation, AI automation, and PR — end-to-end growth services from Brandfra." },
      { property: "og:title", content: "Services — Brandfra" },
      { property: "og:description", content: "End-to-end digital marketing and AI automation services to scale your business online." },
      { property: "og:url", content: "https://www.brandfra.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://www.brandfra.com/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="hero-grad py-16 lg:py-14">
        <div className="container-page text-center max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-brand font-bold">Services</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold">End-to-end growth services for modern brands</h1>
          <p className="mt-4 text-muted-foreground">From branding to AI automation — one team, one accountable growth partner.</p>
        </div>
      </section>
      <section className="py-14">
        <div className="container-page grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <article key={s.name} className="bg-white rounded-2xl border border-border overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition flex flex-col">
              <div className="aspect-[4/3] overflow-hidden bg-white relative flex items-center justify-center p-3">
                <img src={s.image} alt={s.name} className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition duration-500" loading="lazy" />
                {s.premium && <span className="absolute top-3 right-3 bg-yellow-400 text-yellow-950 text-xs font-bold px-2.5 py-1 rounded-full shadow">⭐ Premium</span>}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h2 className="font-bold text-xl">{s.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{s.desc}</p>
                <Link to="/contact" className="mt-4 inline-flex items-center gap-1.5 text-brand font-semibold text-sm">Get started <ArrowRight className="size-3.5"/></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

    </SiteLayout>
  );
}
