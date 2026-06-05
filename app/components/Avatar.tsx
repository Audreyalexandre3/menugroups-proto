import type { Network } from "../lib/data";

const networkBadge: Record<Network, { bg: string; glyph: React.ReactNode }> = {
  facebook: { bg: "#0866ff", glyph: <span className="text-[9px] font-bold text-white">f</span> },
  instagram: { bg: "#e1306c", glyph: <span className="text-[8px] font-bold text-white">IG</span> },
  linkedin: { bg: "#0a66c2", glyph: <span className="text-[8px] font-bold text-white">in</span> },
  pinterest: { bg: "#e60023", glyph: <span className="text-[9px] font-bold text-white">P</span> },
  tiktok: { bg: "#000000", glyph: <span className="text-[9px] font-bold text-white">♪</span> },
};

export function Avatar({ network }: { network: Network }) {
  const badge = networkBadge[network];
  return (
    <span className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100">
      {/* MaxiZoo-style mark */}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="5" cy="6" r="1.6" fill="#fff" />
        <circle cx="11" cy="6" r="1.6" fill="#fff" />
        <circle cx="3.5" cy="9.5" r="1.4" fill="#fff" />
        <circle cx="12.5" cy="9.5" r="1.4" fill="#fff" />
        <path d="M8 8c2 0 3.5 1.6 3.5 3.2C11.5 12.6 10 13 8 13s-3.5-.4-3.5-1.8C4.5 9.6 6 8 8 8Z" fill="#fff" />
      </svg>
      <span
        className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-2 ring-white"
        style={{ backgroundColor: badge.bg }}
      >
        {badge.glyph}
      </span>
    </span>
  );
}
