"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/* Clicking copies the email to the clipboard and briefly shows "Copied".
   Used everywhere the email appears, in place of a mailto: link. */
export default function CopyEmail({
  className = "",
  style = {},
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      // Fallback for older browsers / insecure contexts
      const ta = document.createElement("textarea");
      ta.value = site.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`copy-email link-underline ${className}`}
      style={style}
      aria-label={`Copy email address ${site.email}`}
    >
      {copied ? "Copied" : site.email}
    </button>
  );
}
