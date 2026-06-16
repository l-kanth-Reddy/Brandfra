import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Disclaimer — Brandfra" },
      { name: "description", content: "Disclaimer regarding information and results published on Brandfra's website." },
    ],
    links: [{ rel: "canonical", href: "https://www.brandfra.com/disclaimer" }],
  }),
  component: () => (
    <SiteLayout>
      <section className="container-page py-16 prose prose-slate max-w-3xl">
        <h1 className="text-4xl font-extrabold">Disclaimer</h1>
        <p className="text-muted-foreground mt-2">Last updated: {new Date().getFullYear()}</p>
        <p className="mt-6">The information on this website is provided for general informational purposes only. While we strive for accuracy, Brandfra makes no warranties about completeness, reliability, or suitability of the content.</p>
        <h2 className="mt-8 text-2xl font-bold">Results Disclaimer</h2>
        <p>Case study results reflect specific client engagements and are not guarantees of future performance. Outcomes vary based on industry, budget, market and execution.</p>
        <h2 className="mt-6 text-2xl font-bold">External Links</h2>
        <p>This site may link to third-party websites. We are not responsible for their content or practices.</p>
        <h2 className="mt-6 text-2xl font-bold">Contact</h2>
        <p>For questions, email officialbrandfra@gmail.com.</p>
      </section>
    </SiteLayout>
  ),
});
