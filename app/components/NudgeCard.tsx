"use client";

import { useState } from "react";
import Link from "next/link";
import { CloseIcon } from "./icons";

export function NudgeCard() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="relative rounded-md border border-grey-10 bg-white p-3 shadow-sm">
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss"
        className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded text-grey-40 hover:bg-grey-05 hover:text-grey-80"
      >
        <CloseIcon width={12} height={12} />
      </button>
      <h3 className="pr-5 text-sm font-bold text-grey-100">Organize with groups</h3>
      <p className="mt-1 text-xs leading-4 text-grey-80">
        Structure your profiles by client, region or team for easier navigation.
      </p>
      <Link
        href="/settings/groups"
        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-blue-100 hover:text-blue-150"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2.5" width="5" height="5" rx="1.2" />
          <rect x="9" y="2.5" width="5" height="5" rx="1.2" />
          <rect x="2" y="9" width="5" height="5" rx="1.2" />
          <path d="M11.5 9v5M9 11.5h5" />
        </svg>
        Set up groups
      </Link>
    </div>
  );
}
