"use client";
import { useEffect } from "react";
import { landingPageHtml } from "@/content/landing-page";
export default function HomePage() {
  useEffect(() => {
    const root = document.documentElement;
    const mode = document.getElementById("mode");
    const theme = (dark: boolean) => { root.dataset.theme = dark ? "dark" : "light"; if (mode) mode.textContent = dark ? "Light mode" : "Dark mode"; };
    let saved: string | null = null;
    try { saved = localStorage.getItem("theme"); } catch {}
    theme(saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
    const onModeClick = () => { const dark = root.dataset.theme !== "dark"; theme(dark); try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {} };
    mode?.addEventListener("click", onModeClick);
    const whatsapp = (message: string) => "https://wa.me/237670307126?text=" + encodeURIComponent(message);
    document.querySelectorAll<HTMLAnchorElement>("[data-wa]").forEach((anchor) => { anchor.href = whatsapp(anchor.dataset.wa || ""); anchor.target = "_blank"; anchor.rel = "noopener noreferrer"; });
    const business = document.getElementById("b") as HTMLInputElement | null;
    const goal = document.getElementById("g") as HTMLTextAreaElement | null;
    const send = document.getElementById("send") as HTMLAnchorElement | null;
    const mail = document.getElementById("mail") as HTMLAnchorElement | null;
    const updateContactLinks = () => { const message = "START" + (business?.value.trim() ? "\nI sell: " + business.value.trim() : "") + (goal?.value.trim() ? "\nIn 90 days I want: " + goal.value.trim() : ""); if (send) { send.href = whatsapp(message); send.target = "_blank"; send.rel = "noopener noreferrer"; } if (mail) mail.href = "mailto:inquire@virastak.com?subject=90-day%20content%20service&body=" + encodeURIComponent(message); };
    business?.addEventListener("input", updateContactLinks); goal?.addEventListener("input", updateContactLinks); updateContactLinks();
    return () => { mode?.removeEventListener("click", onModeClick); business?.removeEventListener("input", updateContactLinks); goal?.removeEventListener("input", updateContactLinks); };
  }, []);
  return <main dangerouslySetInnerHTML={{ __html: landingPageHtml }} />;
}
