import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Brandfra" },
      { name: "description", content: "How Brandfra collects, uses, and protects your personal data." },
    ],
    links: [{ rel: "canonical", href: "https://www.brandfra.com/privacy" }],
  }),
  component: () => (
    <SiteLayout>
      <section className="container-page py-16 prose prose-slate max-w-3xl">
        <h1 className="text-4xl font-extrabold">Privacy Policy</h1>
        <p className="text-muted-foreground mt-2">Last updated: {new Date().getFullYear()}</p>
        <p className="mt-6">Brandfra ("we", "us") respects your privacy. This policy explains what data we collect, why, and how we protect it.</p>
        <h2 className="mt-8 text-2xl font-bold">Information We Collect</h2>
        <p>Name, email, phone, company, and any details you share via our forms or WhatsApp/email.</p>
        <h2 className="mt-6 text-2xl font-bold">How We Use Information</h2>
        <p>To respond to enquiries, deliver services, send updates, and improve our offerings. We never sell your data.</p>
        <h2 className="mt-6 text-2xl font-bold">Cookies & Analytics</h2>
        <p>We use minimal analytics to understand site performance. You can disable cookies via your browser.</p>
        <h2 className="mt-6 text-2xl font-bold">Your Rights</h2>
        <p>You may request access, correction, or deletion of your data by emailing officialbrandfra@gmail.com.</p>
        <h2 className="mt-6 text-2xl font-bold">Contact</h2>
        <p>Brandfra, Visakhapatnam, India — officialbrandfra@gmail.com</p>
      </section>
    </SiteLayout>
  ),
});
