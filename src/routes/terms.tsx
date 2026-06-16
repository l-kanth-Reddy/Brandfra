import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Brandfra" },
      { name: "description", content: "Terms governing the use of Brandfra's website and services." },
    ],
    links: [{ rel: "canonical", href: "https://www.brandfra.com/terms" }],
  }),
  component: () => (
    <SiteLayout>
      <section className="container-page py-16 prose prose-slate max-w-3xl">
        <h1 className="text-4xl font-extrabold">Terms & Conditions</h1>
        <p className="text-muted-foreground mt-2">Last updated: {new Date().getFullYear()}</p>
        <p className="mt-6">By using this website and engaging Brandfra's services, you agree to the following terms.</p>
        <h2 className="mt-8 text-2xl font-bold">Services</h2>
        <p>Scope, deliverables, timelines, and payment terms are defined per project proposal or retainer agreement.</p>
        <h2 className="mt-6 text-2xl font-bold">Intellectual Property</h2>
        <p>All site content, branding, and materials are property of Brandfra unless stated otherwise.</p>
        <h2 className="mt-6 text-2xl font-bold">Payments & Refunds</h2>
        <p>Project fees are non-refundable once work has commenced unless otherwise agreed in writing.</p>
        <h2 className="mt-6 text-2xl font-bold">Limitation of Liability</h2>
        <p>Brandfra is not liable for indirect or consequential losses arising from use of our services or website.</p>
        <h2 className="mt-6 text-2xl font-bold">Governing Law</h2>
        <p>These terms are governed by the laws of India. Jurisdiction: Visakhapatnam.</p>
      </section>
    </SiteLayout>
  ),
});
