import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
  head: () => ({
    meta: [
      { title: "Synapses Group — Home" },
      {
        name: "description",
        content: "The Synapses Group homepage is available at the root address.",
      },
      { property: "og:title", content: "Synapses Group — Home" },
      {
        property: "og:description",
        content: "Visit the Synapses Group homepage.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});