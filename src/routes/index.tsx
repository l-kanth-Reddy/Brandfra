import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Bot, BrainCircuit, ChartLine, CheckCircle2, ChevronDown, Rocket, Search, Sparkles, Star, Target, Users, Zap, Lightbulb, Crosshair } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { brand, caseStudies, clients, industries, services, testimonials, faqs } from "@/lib/site-data";
import { useState } from "react";
import { PdfModal } from "@/components/PdfModal";
import { ContactForm } from "@/components/ContactForm";
import { Typewriter } from "@/components/Typewriter";
import { ConsultationPopup } from "@/components/ConsultationPopup";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brandfra — Digital Marketing & AI Automation Agency" },
      { name: "description", content: "We don't just market businesses — we build brands people remember. Branding, SEO, content, lead gen, performance marketing, PR, and AI automation." },
      { property: "og:title", content: "Brandfra — Build Brands That People Remember" },
      { property: "og:description", content: "Powering growth through branding, SEO, content, lead gen, performance marketing, PR, and AI automation." },
      { property: "og:image", content: brand.logoUrl },
      { property: "og:url", content: "https://www.brandfra.com/" },
    ],
    links: [{ rel: "canonical", href: "https://www.brandfra.com/" }],
  }),
  component: Home,
});

function Home() {
  const [pdf, setPdf] = useState<{ url: string; title: string } | null>(null);
  return (
    <SiteLayout>
      <Hero />
      <ClientsMarquee />
      <Stats />
      <WhyDifferent />
      <Problems />
      <GrowthEngine />
      <Services />
      <Industries />
      <Process />
      <CaseStudies onOpen={(c) => setPdf({ url: c.pdf, title: `${c.name} — Case Study` })} />
      <Testimonials />
      <FAQ />
      <ContactCTA />
      {pdf && <PdfModal {...pdf} onClose={() => setPdf(null)} />}
      <ConsultationPopup />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section className="hero-grad">
      <div className="container-page py-12 lg:py-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white border border-border px-4 py-1.5 shadow-sm">
            <span className="flex">{[0,1,2,3,4].map(i=><Star key={i} className="size-3.5 fill-yellow-400 text-yellow-400"/>)}</span>
            <span className="text-xs font-medium">Trusted by 50+ Brands Across India &amp; US</span>
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
            We Don't Just Market Businesses.{" "}
            <span className="text-brand">We Build Brands</span> That People Remember.
          </h1>
          <p className="mt-6 text-lg text-foreground/80">
            Powering growth through{" "}
            <Typewriter className="text-brand font-semibold" words={["SEO","Branding","Content","Lead Generation","Performance Marketing","PR & Media","AI Automation"]} />
          </p>
          <p className="mt-3 text-muted-foreground max-w-xl">
            Helping founders and businesses grow through branding, SEO, content, lead generation, performance marketing, PR, and AI automation.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["AI-First Agency","Data-Driven","End-to-End Growth","Results Guaranteed"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-border px-3 py-1.5 text-xs font-medium">
                <CheckCircle2 className="size-3.5 text-brand"/>{t}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">Get Free Consultation <ArrowRight className="size-4"/></Link>
            <Link to="/services" className="btn-outline">Explore Services</Link>
          </div>
        </div>
        <DashboardCard />
      </div>
    </section>
  );
}

function DashboardCard() {
  const bars = [
    { label: "Lead Growth", value: "+245%", change: "+32% this month", color: "bg-brand", w: "94%" },
    { label: "Website Traffic", value: "+180%", change: "+18% this month", color: "bg-indigo-500", w: "78%" },
    { label: "Brand Reach", value: "100K+", change: "New milestone", color: "bg-violet-500", w: "65%" },
    { label: "AI Automations", value: "50+", change: "Active right now", color: "bg-fuchsia-500", w: "55%" },
  ];
  return (
    <div className="relative">
      <div className="bg-white rounded-2xl border border-border shadow-xl p-6 sm:p-8">
        <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Campaign Dashboard</p>
        <h3 className="text-2xl font-bold mt-1">Growth Overview</h3>
        <div className="mt-6 space-y-5">
          {bars.map((b) => (
            <div key={b.label}>
              <div className="flex justify-between text-sm">
                <span className="font-medium">{b.label}</span>
                <span className="text-right">
                  <span className="text-success font-medium mr-2">{b.change}</span>
                  <span className="font-bold">{b.value}</span>
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
                <div className={`h-full ${b.color}`} style={{ width: b.w }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-7 grid grid-cols-3 gap-4 pt-6 border-t border-border">
          {[["50+","Campaigns"],["10+","Industries"],["50+","Clients"]].map(([n,l]) => (
            <div key={l} className="text-center">
              <p className="text-2xl font-extrabold text-brand">{n}</p>
              <p className="text-xs text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -top-3 -right-3 bg-white rounded-xl shadow-lg border border-border px-4 py-2.5 text-sm animate-float">
        <p className="text-xs text-muted-foreground">New Demo Booked</p>
        <p className="font-bold">WhatsMarketing <span className="text-success">+1,979</span></p>
      </div>
    </div>
  );
}

function ClientsMarquee() {
  const row = [...clients, ...clients];
  return (
    <section className="py-14 bg-white">
      <div className="container-page text-center">
        <p className="text-xs uppercase tracking-widest text-brand font-bold">Our Clients</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold">Businesses Growing With Brandfra</h2>
        <p className="mt-2 text-muted-foreground">Helping startups and businesses build visibility, authority and growth.</p>
      </div>
      <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex gap-12 w-max animate-marquee items-center">
          {row.map((c, i) => (
            <img key={i} src={c.logo} alt={c.name} className="h-12 sm:h-14 w-auto object-contain opacity-90 hover:opacity-100 hover:scale-105 transition" loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const s = [["50+","Projects Delivered"],["10+","Industries Served"],["100K+","Audience Reached"],["24/7","AI Support"]];
  return (
    <section className="py-14 bg-brand text-white">
      <div className="container-page grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {s.map(([n,l]) => (
          <div key={l}>
            <p className="text-4xl sm:text-5xl font-extrabold">{n}</p>
            <p className="mt-2 text-white/80">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhyDifferent() {
  const items = [
    { icon: Sparkles, t: "Branding + Marketing + AI", d: "A holistic approach combining creative branding with data-driven marketing and automation." },
    { icon: ChartLine, t: "Data-Driven Decisions", d: "Every campaign, design, and automation is backed by hard data and analytics." },
    { icon: Target, t: "End-to-End Growth Partner", d: "We don't just execute; we strategize, build, and scale your entire digital presence." },
    { icon: Bot, t: "Automation-First Approach", d: "We build systems that work for you 24/7, reducing manual effort and scaling revenue." },
  ];
  return (
    <section className="py-14">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold">Why Brandfra is Different</h2>
          <p className="mt-3 text-muted-foreground">We combine the professionalism of a top-tier consultancy with the agility and innovation of a modern tech agency.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="bg-white rounded-2xl border border-border p-6 hover:shadow-xl hover:-translate-y-1 transition">
              <div className="size-12 rounded-xl bg-brand-soft text-brand grid place-items-center"><Icon className="size-6"/></div>
              <h3 className="mt-4 font-bold text-lg">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Problems() {
  const probs = [
    ["No Brand Identity","Blending in with competitors instead of standing out with a unique voice."],
    ["Poor Online Visibility","Great product, but nobody can find you on Google or social media."],
    ["No Consistent Leads","Relying on referrals instead of a predictable lead generation system."],
    ["Wasted Ad Budget","Running ads without tracking ROI, resulting in high customer acquisition costs."],
    ["Manual Operations","Spending hours on repetitive tasks instead of focusing on high-level growth."],
    ["Random Content","Posting just to post, without a strategic funnel that drives actual sales."],
  ];
  return (
    <section className="py-14 bg-muted">
      <div className="container-page">
        <h2 className="text-3xl sm:text-4xl font-bold text-center">Why Most Businesses Struggle Online</h2>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {probs.map(([t, d]) => (
            <div key={t} className="bg-white rounded-2xl border border-border p-6">
              <div className="size-10 rounded-full bg-destructive/10 text-destructive grid place-items-center text-lg font-bold">!</div>
              <h3 className="mt-4 font-bold">{t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 bg-brand text-white rounded-2xl p-8 text-center">
          <h3 className="text-xl sm:text-2xl font-bold">Brandfra Solves These Problems Through Strategy, Branding, Automation &amp; Growth Systems.</h3>
          <p className="mt-2 text-white/85">Stop guessing. Start growing with predictability.</p>
        </div>
      </div>
    </section>
  );
}

function GrowthEngine() {
  const steps = [
    { week: "Week 1", title: "THINK", sub: "Research & Strategy", Icon: Lightbulb },
    { week: "Week 2", title: "BRAND", sub: "Identity & Design", Icon: Crosshair },
    { week: "Week 3-4", title: "REACH", sub: "SEO & Content", Icon: Users },
    { week: "Week 5-6", title: "CONVERT", sub: "Ads & Lead Gen", Icon: Target },
    { week: "Week 7", title: "AUTOMATE", sub: "AI Systems", Icon: Bot },
    { week: "Ongoing", title: "SCALE", sub: "Optimization", Icon: Rocket },
  ];
  return (
    <section className="py-14 bg-white">
      <div className="container-page">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">The Brandfra Growth Engine™</h2>
          <p className="mt-3 text-muted-foreground">Our proven 6-step framework to transform your digital presence.</p>
        </div>
        <div className="mt-16 relative">
          <div className="hidden lg:block absolute top-[42px] left-[8%] right-[8%] h-px bg-border" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-4">
            {steps.map(({ week, title, sub, Icon }) => (
              <div key={title} className="relative flex flex-col items-center text-center">
                <div className="relative">
                  <div className="size-[84px] rounded-full bg-white border-2 border-brand grid place-items-center shadow-sm">
                    <Icon className="size-8 text-brand" strokeWidth={1.8}/>
                  </div>
                  <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-brand text-white text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap">{week}</span>
                </div>
                <h3 className="mt-8 text-lg font-extrabold tracking-wide">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-14 bg-muted">
      <div className="container-page">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">Our Services</h2>
            <p className="mt-2 text-muted-foreground">End-to-end solutions to scale your business online.</p>
          </div>
          <Link to="/services" className="text-brand font-semibold inline-flex items-center gap-1.5">View All Services <ArrowRight className="size-4"/></Link>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <article key={s.name} className="bg-white rounded-2xl border border-border overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition flex flex-col">
              <div className="aspect-[4/3] overflow-hidden bg-white relative flex items-center justify-center p-3">
                <img src={s.image} alt={s.name} className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition duration-500" loading="lazy" />
                {s.premium && <span className="absolute top-3 right-3 bg-yellow-400 text-yellow-950 text-xs font-bold px-2.5 py-1 rounded-full shadow">⭐ Premium</span>}
              </div>
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-lg">{s.name}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2 flex-1">{s.desc}</p>
                <Link to="/contact" className="mt-4 inline-flex items-center gap-1.5 text-brand font-semibold text-sm">Learn More <ArrowRight className="size-3.5"/></Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="py-14">
      <div className="container-page">
        <h2 className="text-3xl sm:text-4xl font-bold text-center">Industries We Serve</h2>
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {industries.map((i) => (
            <div key={i.name} className="bg-white rounded-2xl border border-border p-5 text-center hover:border-brand hover:bg-brand-soft transition">
              <h3 className="font-bold">{i.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">{i.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ["Discovery Call","Understanding your goals and challenges."],
    ["Business Audit","Deep dive into your current digital presence."],
    ["Strategy","Crafting a custom roadmap for growth."],
    ["Execution","Deploying campaigns, websites, and content."],
    ["Optimization","Testing and refining based on data."],
    ["Scale","Amplifying what works to maximize ROI."],
  ];
  return (
    <section className="py-14 bg-muted">
      <div className="container-page">
        <h2 className="text-3xl sm:text-4xl font-bold text-center">Our Process</h2>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map(([t, d], i) => (
            <div key={t} className="bg-white rounded-2xl p-6 border border-border">
              <span className="text-3xl font-extrabold text-brand/30">0{i+1}</span>
              <h3 className="mt-1 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudies({ onOpen }: { onOpen: (c: typeof caseStudies[number]) => void }) {
  return (
    <section id="case-studies" className="py-14">
      <div className="container-page">
        <h2 className="text-3xl sm:text-4xl font-bold text-center">Proven Results</h2>
        <p className="mt-2 text-center text-muted-foreground">Real campaigns. Real businesses. Real growth.</p>
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {caseStudies.map((c) => (
            <article key={c.name} className="bg-white rounded-2xl border border-border p-7 hover:shadow-xl hover:-translate-y-1 transition">
              <div className="flex items-center gap-2 text-xs">
                <span className="bg-brand-soft text-brand font-bold px-2 py-1 rounded">{c.category}</span>
                <span className="text-muted-foreground">Case Study #{c.n}</span>
              </div>
              <h3 className="mt-4 text-2xl font-extrabold">{c.name}</h3>
              <p className="text-sm text-muted-foreground">{c.tag}</p>
              <div className="mt-5 grid grid-cols-3 gap-3 border-y border-border py-5">
                {c.stats.map((st) => (
                  <div key={st.label}>
                    <p className="text-xl font-extrabold text-brand">{st.value}</p>
                    <p className="text-[11px] text-muted-foreground uppercase tracking-wide">{st.label}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => onOpen(c)} className="btn-primary mt-5 w-full">View Case Study PDF</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-14 bg-muted">
      <div className="container-page">
        <h2 className="text-3xl sm:text-4xl font-bold text-center">What Our Clients Say</h2>
        <p className="mt-2 text-center text-muted-foreground">Don't just take our word for it.</p>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.slice(0, 9).map((t, i) => (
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
        <div className="mt-8 text-center">
          <Link to="/about" className="btn-outline inline-flex">See all testimonials <ArrowRight className="size-4"/></Link>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="py-14">
      <div className="container-page max-w-3xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-center">Frequently Asked Questions</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <details key={i} className="group bg-white rounded-2xl border border-border p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer font-semibold">
                {f.q}
                <ChevronDown className="size-5 text-brand transition group-open:rotate-180"/>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section id="contact" className="py-14 bg-gradient-to-br from-brand to-[oklch(0.32_0.2_265)] text-white">
      <div className="container-page grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <p className="text-xs uppercase tracking-widest font-bold text-white/80">Free Consultation</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">Let's Build Your Brand Together</h2>
          <p className="mt-4 text-white/90 max-w-md">Book a free 30-minute consultation with our experts. We'll understand your goals and map out a custom strategy — no commitment required.</p>
          <ul className="mt-6 space-y-2.5">
            {["30-min strategy session — completely free","Custom roadmap built around your business","No sales pressure, no strings attached"].map(t=>(
              <li key={t} className="flex gap-2 text-sm"><BadgeCheck className="size-5 shrink-0"/>{t}</li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={brand.phoneHref} className="bg-white text-brand rounded-full px-5 py-2.5 font-semibold">{brand.phone}</a>
            <a href={`mailto:${brand.email}`} className="border border-white/40 rounded-full px-5 py-2.5 font-semibold hover:bg-white/10">{brand.email}</a>
          </div>
        </div>
        <ContactInlineForm />
      </div>
    </section>
  );
}

function ContactInlineForm() {
  return <ContactForm />;
}
