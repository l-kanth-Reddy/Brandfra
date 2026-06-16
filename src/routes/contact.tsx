import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { ContactForm } from "@/components/ContactForm";
import { brand } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Brandfra" },
      { name: "description", content: "Book a free 30-minute consultation with Brandfra. Call +91 80740 03964 or email officialbrandfra@gmail.com." },
      { property: "og:title", content: "Contact Brandfra" },
      { property: "og:description", content: "Book a free 30-minute consultation. Custom roadmap built around your business." },
      { property: "og:url", content: "https://www.brandfra.com/contact" },
    ],
    links: [{ rel: "canonical", href: "https://www.brandfra.com/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="hero-grad py-16">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-xs uppercase tracking-widest text-brand font-bold">Get in touch</p>
            <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold">Let's Build Your Brand Together</h1>
            <p className="mt-4 text-muted-foreground max-w-md">Book a free 30-minute consultation. We'll understand your goals and map out a custom strategy — no commitment required.</p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-4">
                <span className="size-11 rounded-full bg-brand text-white grid place-items-center"><Phone className="size-5"/></span>
                <a href={brand.phoneHref} className="font-semibold">{brand.phone}</a>
              </li>
              <li className="flex items-center gap-4">
                <span className="size-11 rounded-full bg-brand text-white grid place-items-center"><Mail className="size-5"/></span>
                <a href={`mailto:${brand.email}`} className="font-semibold break-all">{brand.email}</a>
              </li>
              <li className="flex items-center gap-4">
                <span className="size-11 rounded-full bg-[#25D366] text-white grid place-items-center"><MessageCircle className="size-5"/></span>
                <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="font-semibold">Chat on WhatsApp</a>
              </li>
              <li className="flex items-center gap-4">
                <span className="size-11 rounded-full bg-brand-soft text-brand grid place-items-center"><MapPin className="size-5"/></span>
                <span className="font-semibold">Visakhapatnam, India</span>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </SiteLayout>
  );
}
