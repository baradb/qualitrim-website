/* Placeholder "photo plate". Swap for a real <img>/<Image> later.
   PLACEHOLDER — replace with the owner's project photography. */
export default function Placeholder({
  label = "Project photo",
  ratio = "4 / 3",
  className = "",
  style = {},
}: {
  label?: string;
  ratio?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <figure className={`plate ${className}`} style={{ aspectRatio: ratio, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/placeholder.svg"
        alt={`Placeholder: ${label}`}
        style={{ height: "100%", width: "100%", objectFit: "cover" }}
      />
      <figcaption className="dim">{label}</figcaption>
    </figure>
  );
}
