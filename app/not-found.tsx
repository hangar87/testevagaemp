import type { Metadata } from "next";
import { BrandMark } from "@/components/BrandMark";

export const metadata: Metadata = {
  title: "Page not found | Versalo",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="not-found">
      <a className="brand" href="/" aria-label="Versalo home">
        <BrandMark gradient />
        <span>Versalo</span>
      </a>
      <h1>This page is not here</h1>
      <p>The link may be old or mistyped. The landing page has everything about Versalo.</p>
      <a className="btn btn-primary" href="/">
        Go to the homepage
      </a>
    </main>
  );
}
