import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
// import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteLayout } from "@/components/SiteLayout";

function NotFoundComponent() {
  return (
    <SiteLayout>
      <div className="container-page py-32 text-center">
        <p className="text-brand font-semibold">404</p>
        <h1 className="mt-2 text-4xl font-bold">Page not found</h1>
        <p className="mt-3 text-muted-foreground">The page you're looking for doesn't exist.</p>
        <a href="/" className="btn-primary mt-6 inline-flex">Back home</a>
      </div>
    </SiteLayout>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  // useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <SiteLayout>
      <div className="container-page py-32 text-center">
        <h1 className="text-2xl font-bold">Something went wrong</h1>
        <p className="mt-2 text-muted-foreground">Please refresh or head back home.</p>
        <div className="mt-6 flex gap-3 justify-center">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-primary">Try again</button>
          <a href="/" className="btn-outline">Go home</a>
        </div>
      </div>
    </SiteLayout>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Brandfra — Think it. Brand it. Live it." },
      { name: "description", content: "Brandfra is a digital marketing & AI automation agency helping founders and businesses build brands people remember." },
      { name: "author", content: "Brandfra" },
      { property: "og:site_name", content: "Brandfra" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Brandfra",
        url: "/",
        email: "officialbrandfra@gmail.com",
        telephone: "+918074003964",
        sameAs: [
          "https://www.instagram.com/brandfraofficial",
          "https://www.linkedin.com/company/brandfra/",
        ],
      }),
    }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <style>{`
          /* Pin Sketric AI chatbot to the LEFT side, above any left content */
          #sketricgen-widget, .sketricgen-widget, [data-sketricgen-widget],
          iframe[src*="sketricgen"], div[id*="sketricgen"], div[class*="sketricgen"],
          iframe[src*="jswidget"], div[id*="widget-embed"] {
            bottom: 20px !important;
            left: 20px !important;
            right: auto !important;
            z-index: 49 !important;
          }
          /* Constrain the opened chat panel so it doesn't cover the page */
          iframe[src*="sketricgen"][style*="height"],
          iframe[src*="jswidget"][style*="height"],
          div[class*="sketricgen"] iframe,
          div[id*="sketricgen"] iframe {
            max-width: 340px !important;
            max-height: 480px !important;
            width: min(340px, calc(100vw - 32px)) !important;
            height: min(480px, calc(100vh - 120px)) !important;
            border-radius: 16px !important;
            left: 20px !important;
            right: auto !important;
          }
        `}</style>
      </head>
      <body>
        {children}
        <script async src="https://jswidget.sketricgen.ai/widget-embed.js" data-agent-id="skbrand_69f3d5a8-8ee0-4129-9969-62174f5a8908"></script>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
