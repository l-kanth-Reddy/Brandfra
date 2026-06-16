import { Link } from "@tanstack/react-router";
import {
  Instagram, Linkedin, Mail, MapPin, Menu, Phone, X, ChevronDown,
  Sparkles, Search, FileText, Megaphone, Users, Newspaper, Bot, Briefcase,
  Rocket, UtensilsCrossed, GraduationCap, HeartPulse, Home as HomeIcon,
  ShoppingBag, Cpu,
} from "lucide-react";
import { useState } from "react";
import { brand } from "@/lib/site-data";

const nav = [
  { to: "/", label: "Home" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/packages", label: "Packages" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const servicesMenu = [
  { icon: Sparkles, title: "Founder Branding", sub: "Build personal authority" },
  { icon: Briefcase, title: "Business Branding", sub: "Memorable brand identity" },
  { icon: Search, title: "SEO", sub: "Rank higher, get found" },
  { icon: FileText, title: "Content Strategy", sub: "Content that drives results" },
  { icon: Megaphone, title: "Performance Marketing", sub: "ROI-focused advertising" },
  { icon: Users, title: "Lead Generation", sub: "Qualified leads on demand" },
  { icon: Newspaper, title: "PR & Media", sub: "Earned authority & media" },
  { icon: Bot, title: "AI Automation", sub: "24/7 AI agents", badge: "Premium" },
];

const solutionsMenu = [
  { icon: Rocket, title: "Startups", sub: "Fast growth, early stage" },
  { icon: UtensilsCrossed, title: "Restaurants", sub: "Foot traffic & online" },
  { icon: GraduationCap, title: "Education", sub: "Student enrollment" },
  { icon: HeartPulse, title: "Healthcare", sub: "Patient acquisition" },
  { icon: HomeIcon, title: "Real Estate", sub: "Property leads" },
  { icon: ShoppingBag, title: "Retail", sub: "eCommerce growth" },
  { icon: Cpu, title: "Technology", sub: "B2B SaaS growth" },
  { icon: Briefcase, title: "Professional Services", sub: "Client acquisition" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
      <div className="bg-brand text-white text-[11px]">
        <div className="container-page flex items-center justify-between py-1.5 gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5"><MapPin className="size-3"/> Visakhapatnam's #1 Digital Marketing &amp; Business Growth Partner</span>
            <a href={`mailto:${brand.email}`} className="inline-flex items-center gap-1.5 hover:underline"><Mail className="size-3"/>{brand.email}</a>
          </div>
          <div className="flex items-center gap-3">
            <a href={brand.instagram} aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram className="size-3.5"/></a>
            <a href={brand.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin className="size-3.5"/></a>
          </div>
        </div>
      </div>
      <div className="container-page flex items-center justify-between py-2.5 gap-4">
        <Link to="/" className="flex items-center shrink-0">
          <img src={brand.logoUrl} alt="Brandfra logo" className="h-11 md:h-12 w-auto" />
        </Link>
        <nav className="hidden lg:flex items-center gap-7">
          <Link to="/" className="text-sm font-semibold text-foreground hover:text-brand transition" activeProps={{ className: "text-brand" }}>Home</Link>
          <Dropdown label="Services" to="/services" items={servicesMenu} />
          <Dropdown label="Solutions" to="/services" items={solutionsMenu} />
          {nav.slice(1).map((n) => (
            <Link key={n.to} to={n.to} className="text-sm font-semibold text-foreground hover:text-brand transition" activeProps={{ className: "text-brand" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <a href={brand.phoneHref} className="flex items-center gap-2 text-sm font-semibold">
            <span className="size-8 rounded-full bg-brand-soft text-brand grid place-items-center"><Phone className="size-3.5"/></span>
            {brand.phone}
          </a>
          <Link to="/contact" className="btn-primary text-sm py-2 px-4">Book Consultation</Link>
        </div>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X/> : <Menu/>}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <div className="container-page py-3 flex flex-col gap-0.5">
            {[{to:"/",label:"Home"},{to:"/services",label:"Services"},{to:"/services",label:"Solutions"},...nav.slice(1)].map((n,i) => (
              <Link key={i} to={n.to as any} onClick={() => setOpen(false)} className="py-2.5 font-semibold" activeProps={{ className: "text-brand" }}>{n.label}</Link>
            ))}
            <a href={brand.phoneHref} className="py-2.5 font-semibold text-brand">{brand.phone}</a>
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2 self-start">Book Consultation</Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Dropdown({ label, to, items }: { label: string; to: string; items: { icon: any; title: string; sub: string; badge?: string }[] }) {
  return (
    <div className="relative group">
      <button className="text-sm font-semibold text-foreground hover:text-brand transition inline-flex items-center gap-1 py-2">
        {label} <ChevronDown className="size-3.5 group-hover:rotate-180 transition-transform duration-300"/>
      </button>
      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
        <div className="w-[360px] bg-white rounded-2xl shadow-2xl border border-border p-2">
          <ul className="max-h-[420px] overflow-y-auto">
            {items.map(({ icon: Icon, title, sub, badge }) => (
              <li key={title}>
                <Link to={to} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-brand-soft transition group/item">
                  <span className="size-9 shrink-0 rounded-lg bg-brand-soft text-brand grid place-items-center group-hover/item:bg-brand group-hover/item:text-white transition">
                    <Icon className="size-4"/>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-semibold text-sm text-foreground">
                      {title}
                      {badge && <span className="text-[10px] font-bold bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded">⭐ {badge}</span>}
                    </span>
                    <span className="block text-xs text-muted-foreground">{sub}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn-primary w-full mt-2 text-sm py-2.5">Book Free Consultation</Link>
        </div>
      </div>
    </div>
  );
}
