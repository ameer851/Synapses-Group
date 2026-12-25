import { Outlet, Link, createRootRoute, HeadContent, Scripts, redirect } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-dim">Synapses Group</div>
        <h1 className="mt-6 text-7xl font-semibold text-light tracking-tight">404</h1>
        <h2 className="mt-4 font-serif italic text-lg text-silver">This node isn't on the network.</h2>
        <p className="mt-2 text-sm text-silver/70">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-light px-6 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-90"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  beforeLoad: ({ location }) => {
    if (location.pathname === "/index") {
      throw redirect({ to: "/", replace: true });
    }
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Synapses Group" },
      { name: "theme-color", content: "#080808" },
      { property: "og:site_name", content: "Synapses Group" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Synapses Group",
          "legalName": "Synapses Group, Inc.",
          "url": "https://synapsesgroup.co",
          "logo": "https://synapsesgroup.co/synapses-network.png",
          "description": "Synapses Group is a diversified holding company that builds, acquires, and compounds exceptional businesses across technology, energy, infrastructure, media, bio, and continuity.",
          "foundingDate": "2026",
          "founder": [{ "@type": "Person", "name": "Ali Abubakar" }],
          "knowsAbout": [
            "Technology",
            "Energy",
            "Infrastructure",
            "Media",
            "Bio",
            "Continuity",
            "Holding Companies"
          ]
        }),
      },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/synapses-network.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@1,400;1,500&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
