"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    NomyxDownloadPopup?: {
      open: (id: string, trigger?: HTMLElement | null) => void;
      close: () => void;
    };
  }
}

const POPUP_ROOT_ATTR = "data-nx-download-popup-root";

export default function DownloadPopup() {
  useEffect(() => {
    let cancelled = false;

    const handleHashDeepLink = () => {
      const match = window.location.hash.match(/^#download-(\d+)$/);
      if (match && window.NomyxDownloadPopup) {
        window.NomyxDownloadPopup.open(match[1]);
      }
    };

    // If the popup is already mounted in document.body from a prior navigation,
    // reuse it so document event listeners are never duplicated.
    if (document.getElementById("nxm")) {
      handleHashDeepLink();
      return;
    }

    fetch("/forms/nomyx-download-popup.html")
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load download popup (${res.status})`);
        return res.text();
      })
      .then((html) => {
        if (cancelled || document.getElementById("nxm")) return;
        const root = document.createElement("div");
        root.setAttribute(POPUP_ROOT_ATTR, "true");
        const fragment = document.createRange().createContextualFragment(html);
        root.appendChild(fragment);
        document.body.appendChild(root);
      })
      .catch((err) => {
        console.error("DownloadPopup load error:", err);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
