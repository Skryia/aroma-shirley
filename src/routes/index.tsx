import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aroma Shirley — Independent Café in Shirley, Southampton" },
      { name: "description", content: "Aroma Shirley is a warm, welcoming independent café on Shirley High Street serving fresh breakfasts, lunches, paninis, cakes and great coffee." },
      { property: "og:title", content: "Aroma Shirley — Independent Café" },
      { property: "og:description", content: "Fresh ingredients, generous portions, friendly service. Visit us on Shirley High Street, Southampton." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  // The real site is the plain-HTML build under /public/. Vite serves those
  // files at the origin root in dev, and on GitHub Pages you just upload the
  // contents of /public/ to your repo — no build step, no redirects, no
  // framework involved.
  return (
    <iframe
      src="/index.html"
      title="Aroma Shirley"
      style={{ border: 0, width: "100vw", height: "100vh", display: "block" }}
    />
  );
}
