import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Seen, Trusted, Chosen | ViraStak 90-day content service", description: "A 90-day done-with-you video content service helping businesses become more visible, build trust and generate enquiries." };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Figtree:wght@400;700&display=swap" rel="stylesheet" /></head><body>{children}</body></html>; }
