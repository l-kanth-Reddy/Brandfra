import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Star } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { packages } from "@/lib/site-data";

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Packages & Pricing — Brandfra" },
      { name: "description", content: "Choose the right digital marketing solution for your business. Management packages, action plans, and brand foundations." },
      { property: "og:title", content: "Packages — Brandfra" },
      { property: "og:description", content: "Scalable digital marketing packages for every stage of growth." },
      { property: "og:url", content: "https://www.brandfra.com/packages" },
    ],
    links: [{ rel: "canonical", href: "https://www.brandfra.com/packages" }],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  const groups = [packages.management, packages.action, packages.brand];
  return (
    <SiteLayout>
      <section className="hero-grad py-16 lg:py-14">
        <div className="container-page text-center max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-brand font-bold">Pricing &amp; Packages</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold">Digital Marketing Agency Services &amp; Packages</h1>
          <p className="mt-4 text-muted-foreground">From branding and social media management to a complete digital presence — scalable solutions for every stage of growth.</p>
        </div>
      </section>
      {groups.map((g) => (
        <section key={g.title} className="py-14 odd:bg-muted">
          <div className="container-page">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl font-bold">{g.title}</h2>
              <p className="mt-2 text-muted-foreground">{g.sub}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {g.items.map((it) => {
                const popular = (it as any).popular;
                return (
                  <div key={it.name} className={`relative bg-white rounded-2xl border p-7 flex flex-col ${popular ? "border-brand shadow-xl" : "border-border"}`}>
                    {popular && <span className="absolute -top-3 left-7 inline-flex items-center gap-1 bg-brand text-white text-xs font-bold px-3 py-1 rounded-full"><Star className="size-3.5 fill-current"/>Most Popular</span>}
                    <h3 className="text-xl font-extrabold">{it.name}</h3>
                    <ul className="mt-4 space-y-2 text-sm text-foreground/80 flex-1">
                      {it.points.map((p) => (
                        <li key={p} className="flex gap-2"><CheckCircle2 className="size-4 text-brand shrink-0 mt-0.5"/>{p}</li>
                      ))}
                    </ul>
                    <div className="mt-6 pt-5 border-t border-border">
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">Investment</p>
                      <p className="text-2xl font-extrabold text-brand mt-1">{it.price}</p>
                      <Link to="/contact" className="btn-primary mt-5 w-full">Get Started</Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </SiteLayout>
  );
}
