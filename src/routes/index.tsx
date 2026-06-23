import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import rawHtml from "../../public/index.html?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aroma Shirley — Independent Café in Shirley, Southampton" },
      { name: "description", content: "Aroma Shirley is a warm, welcoming independent café on Shirley High Street serving fresh breakfasts, lunches, paninis, cakes and great coffee." },
      { property: "og:title", content: "Aroma Shirley — Independent Café" },
      { property: "og:description", content: "Fresh ingredients, generous portions, friendly service. Visit us on Shirley High Street, Southampton." },
      { property: "og:image", content: "/images/hero.jpg" },
    ],
  }),
  component: Index,
});

function Index() {
  // The real site is the plain-HTML build under /public. We render it inside an
  // iframe so the preview shows the exact same page that GitHub Pages will serve
  // (just upload the contents of /public to the repo root — no build step, no
  // redirects, no framework needed).
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    // Write the static HTML directly so relative asset paths (css/, js/, images/)
    // resolve against the current origin's /public assets served by Vite.
    const iframe = ref.current;
    if (!iframe) return;
    iframe.srcdoc = rawHtml;
  }, []);
  return (
    <iframe
      ref={ref}
      title="Aroma Shirley"
      style={{ border: 0, width: "100vw", height: "100vh", display: "block" }}
    />
  );
}
