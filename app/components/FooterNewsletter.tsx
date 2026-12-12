"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    NomyxForms?: {
      renderCaptchas: () => void;
      fill: (form: HTMLFormElement | null, cta?: string) => void;
      slug: (text: string) => string;
      onSuccess: (handler: (id: string) => void) => void;
    };
  }
}

export default function FooterNewsletter() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    fetch("/forms/nomyx-newsletter-footer.html")
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load newsletter form (${res.status})`);
        return res.text();
      })
      .then((html) => {
        if (cancelled || !containerRef.current) return;
        containerRef.current.innerHTML = "";
        const fragment = document.createRange().createContextualFragment(html);
        containerRef.current.appendChild(fragment);

        // Ensure reCAPTCHA renders on client-side navigations when grecaptcha is already loaded
        timerId = setTimeout(() => {
          window.NomyxForms?.renderCaptchas();
        }, 120);
      })
      .catch((err) => {
        console.error("FooterNewsletter load error:", err);
      });

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
      if (container) {
        container.innerHTML = "";
      }
    };
  }, []);

  return <div ref={containerRef} />;
}
