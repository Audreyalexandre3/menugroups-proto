import Link from "next/link";

type RailIcon = { key: string; href?: string; node: React.ReactNode; active?: boolean };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function LeftRail({ active }: { active: "inbox" | "none" }) {
  const items: RailIcon[] = [
    {
      key: "inbox",
      href: "/",
      active: active === "inbox",
      node: (
        <svg width="22" height="22" viewBox="0 0 22 22" {...stroke}>
          <path d="M3 6.5C3 5.1 4.1 4 5.5 4h11C17.9 4 19 5.1 19 6.5v9c0 1.4-1.1 2.5-2.5 2.5h-11C4.1 18 3 16.9 3 15.5v-9Z" />
          <path d="M3 11h4l1.5 2h5L15 11h4" />
        </svg>
      ),
    },
    {
      key: "calendar",
      node: (
        <svg width="22" height="22" viewBox="0 0 22 22" {...stroke}>
          <rect x="3.5" y="4.5" width="15" height="13" rx="2" />
          <path d="M3.5 8.5h15M7 3v3M15 3v3" />
        </svg>
      ),
    },
    {
      key: "analytics",
      node: (
        <svg width="22" height="22" viewBox="0 0 22 22" {...stroke}>
          <path d="M4 17V9M9 17V5M14 17v-5M19 17V8" />
        </svg>
      ),
    },
    {
      key: "listening",
      node: (
        <svg width="22" height="22" viewBox="0 0 22 22" {...stroke}>
          <path d="M11 3a8 8 0 1 0 8 8" />
          <path d="M11 7a4 4 0 1 0 4 4" />
          <circle cx="11" cy="11" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      key: "advocacy",
      node: (
        <svg width="22" height="22" viewBox="0 0 22 22" {...stroke}>
          <path d="M11 3 13 8l5 .4-3.8 3.3 1.2 5L11 14.5 6.6 16.7l1.2-5L4 8.4 9 8 11 3Z" />
        </svg>
      ),
    },
  ];

  return (
    <nav className="flex w-16 shrink-0 flex-col items-center gap-1 bg-orange-100 py-3 text-white">
      {/* Brand logo */}
      <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-lg">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2c5 0 9 3.6 9 8.4 0 4.2-3 7-7 7-1 0-1.6-.2-2.4-.6-.4 1-.8 2-2.6 2.6 1-1.4 1-2.4.6-3-1.8-1-3-2.8-3-5.4 0-3 2.2-5 5-5 2.4 0 4 1.6 4 3.6 0 1.6-1 2.8-2.6 2.8-.8 0-1.4-.4-1.4-1.1 0-.6.4-.8.4-1.4 0-.5-.4-.9-1-.9-.8 0-1.4.8-1.4 2 0 1.6 1.2 2.7 3 2.7 2.2 0 3.8-1.7 3.8-4.1C18.4 7.2 15.4 5 11.6 5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Workspace switcher */}
      <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-bold text-purple-80">
        W
      </div>

      {items.map((it) => {
        const inner = (
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
              it.active ? "bg-white/20" : "hover:bg-white/15"
            }`}
          >
            {it.node}
          </span>
        );
        return it.href ? (
          <Link key={it.key} href={it.href} aria-label={it.key}>
            {inner}
          </Link>
        ) : (
          <button key={it.key} aria-label={it.key}>
            {inner}
          </button>
        );
      })}

      <div className="mt-auto flex flex-col items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-white">
          <svg width="18" height="18" viewBox="0 0 18 18" {...stroke}>
            <path d="M15 3 2 8.5l4.5 1.8M15 3l-2 11-4.5-3.7M15 3 6.5 10.3M6.5 10.3V14l2-2.2" />
          </svg>
        </span>
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/15">
          <svg width="20" height="20" viewBox="0 0 20 20" {...stroke}>
            <path d="M10 3a4 4 0 0 0-4 4c0 4-1.5 5-1.5 5h11S14 11 14 7a4 4 0 0 0-4-4ZM8.5 15a1.5 1.5 0 0 0 3 0" />
          </svg>
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-150 px-1 text-[9px] font-bold">
            23
          </span>
        </button>
        <button className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/15">
          <svg width="18" height="18" viewBox="0 0 18 18" {...stroke}>
            <path d="M9 4v10M4 9h10" />
          </svg>
        </button>
        <span className="mt-1 h-8 w-8 rounded-full bg-grey-40 ring-2 ring-white/40" />
      </div>
    </nav>
  );
}
