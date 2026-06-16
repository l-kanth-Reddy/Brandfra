import { Link } from "@tanstack/react-router";
import { Clock, CalendarClock, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, ArrowRight } from "lucide-react";
import { brand } from "@/lib/site-data";

export function Footer() {
  function scrollToContact() {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.location.href = "/contact";
  }

  return (
    <>
      {/* CTA above footer */}
      <section className="relative overflow-hidden bg-[oklch(0.14_0.04_265)] text-white py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,oklch(0.48_0.22_265/0.45),transparent_60%),radial-gradient(circle_at_80%_70%,oklch(0.55_0.2_280/0.35),transparent_60%)]"/>
        <div className="container-page relative">
          <div className="mx-auto max-w-3xl text-center rounded-3xl border border-white/15 bg-white/5 backdrop-blur-xl p-10 shadow-[0_30px_80px_-30px_oklch(0.48_0.22_265/0.6)]">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Ready to Grow Your Business?</h2>
            <p className="mt-3 text-white/80">Let's discuss your goals and build a strategy that delivers real results.</p>
            <button onClick={scrollToContact} className="mt-7 inline-flex items-center gap-2 bg-white text-brand font-semibold rounded-full px-7 py-3.5 hover:scale-[1.03] hover:shadow-2xl transition">
              Book a Free Strategy Call <ArrowRight className="size-4"/>
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-[oklch(0.12_0.04_265)] text-white/80">
        <div className="container-page py-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="bg-white inline-block rounded-xl p-3">
              <img src={brand.logoUrl} alt="Brandfra" className="h-16 md:h-20 w-auto" />
            </div>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white font-medium">
              Helping businesses build their digital presence through branding, websites, marketing, automation, and lead generation. We create strategies that turn visibility into growth.
            </p>
            <div className="mt-6">
              <p className="text-white font-semibold">Follow Brandfra</p>
              <p className="text-xs text-white/60 mt-1">Branding Insights • Marketing Strategies • Business Growth</p>
              <div className="mt-3 flex items-center gap-3">
                <a href={brand.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="size-11 grid place-items-center rounded-full bg-white/10 hover:bg-brand hover:-translate-y-0.5 hover:shadow-lg transition"><Instagram className="size-5"/></a>
                <a href={brand.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="size-11 grid place-items-center rounded-full bg-white/10 hover:bg-brand hover:-translate-y-0.5 hover:shadow-lg transition"><Linkedin className="size-5"/></a>
                <a href={brand.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="size-11 grid place-items-center rounded-full bg-white/10 hover:bg-[#25D366] hover:-translate-y-0.5 hover:shadow-lg transition"><MessageCircle className="size-5"/></a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-white transition">About</Link></li>
              <li><Link to="/services" className="hover:text-white transition">Services</Link></li>
              <li><Link to="/case-studies" className="hover:text-white transition">Case Studies</Link></li>
              <li><Link to="/packages" className="hover:text-white transition">Packages</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-white font-semibold mb-4">Get in touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2.5 items-start"><Phone className="size-4 mt-0.5 text-brand shrink-0"/><a href={brand.phoneHref} className="hover:text-white transition">{brand.phone}</a></li>
              <li className="flex gap-2.5 items-start"><Mail className="size-4 mt-0.5 text-brand shrink-0"/><a href={`mailto:${brand.email}`} className="hover:text-white break-all transition">{brand.email}</a></li>
              <li className="flex gap-2.5 items-start"><MapPin className="size-4 mt-0.5 text-brand shrink-0"/>Visakhapatnam, India</li>
              <li className="flex gap-2.5 items-start"><Clock className="size-4 mt-0.5 text-brand shrink-0"/>Typically responds within 24 hours</li>
              <li className="flex gap-2.5 items-start"><CalendarClock className="size-4 mt-0.5 text-brand shrink-0"/><span>Monday – Saturday<br/>9:00 AM – 7:00 PM IST</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <p className="container-page py-6 text-center text-sm font-medium text-white/70">
            Helping Businesses Build, Market & Scale Across India.
          </p>
        </div>

        <div className="border-t border-white/10">
          <div className="container-page py-5 text-xs flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-center md:text-left">
            <span>© {new Date().getFullYear()} Brandfra. All Rights Reserved.</span>
            <span className="text-white/60 font-medium tracking-wide">Build. Market. Scale.</span>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
              <span className="text-white/30">|</span>
              <Link to="/terms" className="hover:text-white transition">Terms & Conditions</Link>
              <span className="text-white/30">|</span>
              <Link to="/disclaimer" className="hover:text-white transition">Disclaimer</Link>
            </div>
          </div>
        </div>

        <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-50 size-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-2xl hover:scale-110 transition" aria-label="Chat on WhatsApp">
          <MessageCircle className="size-7"/>
        </a>
      </footer>
    </>
  );
}
