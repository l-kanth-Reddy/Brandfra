import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { testimonials, clients } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Brandfra" },
      { name: "description", content: "Brandfra is a Visakhapatnam-based digital marketing and AI automation agency helping founders and businesses build brands people remember." },
      { property: "og:title", content: "About Brandfra" },
      { property: "og:description", content: "We combine branding, performance marketing, and AI automation under one roof." },
      { property: "og:url", content: "https://www.brandfra.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://www.brandfra.com/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="hero-grad py-16 lg:py-14">
        <div className="container-page text-center max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-brand font-bold">About</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold">Think it. Brand it. Live it.</h1>
          <p className="mt-4 text-muted-foreground">Brandfra is a modern digital marketing and AI automation agency based in Visakhapatnam, serving founders and growing businesses across India and the US.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page grid md:grid-cols-3 gap-6">
          {[
            ["Our mission","Help founders build brands people remember — through strategy, creativity, and automation."],
            ["Our values","Honesty, data-first thinking, and a relentless bias for outcomes over deliverables."],
            ["Our approach","We blend the rigor of a consultancy with the speed of a tech-first studio."],
          ].map(([t,d]) => (
            <div key={t} className="bg-white border border-border rounded-2xl p-6">
              <h3 className="font-bold text-xl">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-muted">
        <div className="container-page">
          <h2 className="text-3xl font-bold text-center">Trusted by 50+ brands</h2>
          <div className="mt-10 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-6 items-center">
            {clients.map((c) => (
              <img key={c.name} src={c.logo} alt={c.name} className="h-14 w-auto mx-auto object-contain grayscale hover:grayscale-0 transition" loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          <h2 className="text-3xl sm:text-4xl font-bold text-center">What Our Clients Say</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <figure key={i} className="bg-white rounded-2xl border border-border p-6">
                <div className="flex gap-0.5">{[0,1,2,3,4].map(i=><Star key={i} className="size-4 fill-yellow-400 text-yellow-400"/>)}</div>
                <blockquote className="mt-3 text-sm text-foreground/80">"{t.quote}"</blockquote>
                <figcaption className="mt-5 pt-4 border-t border-border">
                  <p className="font-bold">{t.who}</p>
                  <p className="text-xs text-muted-foreground">{t.org}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
