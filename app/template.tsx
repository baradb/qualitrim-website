"use client";

// template.tsx re-mounts on every route change, so this entrance animation
// replays on each navigation between pages.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
