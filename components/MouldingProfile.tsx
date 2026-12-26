const profiles: Record<1 | 2 | 3, string> = {
  1: "M0 48 L0 10 Q0 0 10 0 L30 0 Q40 0 40 10 Q40 24 54 24 Q72 24 72 40 L72 48 Z",
  2: "M0 48 L0 0 L18 0 Q26 0 26 8 Q26 20 38 20 Q50 20 50 32 Q50 44 64 44 L80 44 L80 48 Z",
  3: "M0 48 L0 14 Q0 6 8 6 L20 6 L20 0 L34 0 L34 12 Q34 22 46 22 Q60 22 60 36 L60 48 Z",
};

export default function MouldingProfile({
  variant = 1,
  className = "",
}: {
  variant?: 1 | 2 | 3;
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 80 48" fill="none" aria-hidden="true" preserveAspectRatio="none">
      <path d={profiles[variant]} stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" fill="none" />
    </svg>
  );
}
