"use client";

import { useEffect, useRef, useState } from "react";

/* Wraps content and reveals it on scroll, mirroring the old `.reveal` class.
   `as` picks the element tag; `variant="rule"` uses the drawn-line effect. */
export default function Reveal({
  children,
  className = "",
  variant = "reveal",
  style = {},
  delay = 0,
}: {
  children?: React.ReactNode;
  className?: string;
  variant?: "reveal" | "draw-rule";
  style?: React.CSSProperties;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${variant} ${shown ? "in" : ""} ${className}`}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }}
    >
      {children}
    </div>
  );
}
