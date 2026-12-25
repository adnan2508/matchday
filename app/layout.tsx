import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Matchday", manifest: "/manifest.json", icons: { apple: "/icon.png" } };
export const viewport: Viewport = { viewportFit: "cover" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
