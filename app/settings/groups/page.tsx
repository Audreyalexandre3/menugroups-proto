"use client";

import { useState } from "react";
import { LeftRail } from "../../components/LeftRail";
import { SettingsNav } from "../../components/SettingsNav";
import { Avatar } from "../../components/Avatar";
import {
  profiles,
  profileById,
  generateGroups,
  sortOptions,
  type Group,
  type Profile,
  type SortBy,
} from "../../lib/data";
import {
  SearchIcon,
  PlusIcon,
  CloseIcon,
  Sparkles,
  ExternalLink,
  MoreIcon,
  PencilIcon,
  FolderIcon,
  DragHandle,
  ChevronUp,
  ChevronDown,
} from "../../components/icons";

function ProfileRow({ profile }: { profile: Profile }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5">
      <DragHandle className="cursor-grab text-grey-40" width={16} height={16} />
      <span className="h-4 w-4 shrink-0 rounded border border-grey-20" />
      <Avatar network={profile.network} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-grey-100">{profile.name}</p>
        <p className="truncate text-xs text-grey-60">{profile.handle}</p>
      </div>
      {profile.isNew && <span className="text-xs font-bold text-blue-100">New</span>}
      <button className="flex h-7 w-7 items-center justify-center rounded-md text-grey-60 hover:bg-grey-05">
        <MoreIcon width={16} height={16} />
      </button>
    </div>
  );
}

function GroupSection({ group }: { group: Group }) {
  const [open, setOpen] = useState(true);
  const groupProfiles = group.profileIds.map(profileById);

  return (
    <div className="overflow-hidden rounded-md border border-grey-10">
      <div className="flex items-center gap-2 bg-grey-bg px-3 py-2.5">
        <DragHandle className="cursor-grab text-grey-40" width={16} height={16} />
        <FolderIcon className="text-grey-80" width={16} height={16} />
        <span className="text-sm font-bold text-grey-100">{group.name}</span>
        <span className="text-xs text-grey-60">· {groupProfiles.length} profiles</span>
        <div className="ml-auto flex items-center gap-1.5">
          <button className="flex items-center gap-1.5 rounded-md border border-grey-20 bg-white px-2.5 py-1.5 text-xs font-bold text-grey-80 hover:bg-grey-05">
            <PlusIcon width={13} height={13} /> Add profiles
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-md border border-grey-20 bg-white text-grey-60 hover:bg-grey-05">
            <PencilIcon width={15} height={15} />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-md border border-grey-20 bg-white text-grey-60 hover:bg-grey-05">
            <MoreIcon width={16} height={16} />
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-grey-20 bg-white text-grey-60 hover:bg-grey-05"
          >
            {open ? <ChevronUp width={15} height={15} /> : <ChevronDown width={15} height={15} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="bg-white">
          <label className="flex items-center gap-2 border-b border-grey-10 px-3 py-2.5 text-xs text-grey-80">
            <span className="h-4 w-4 rounded border border-grey-20" />
            Select all profiles
          </label>
          <div className="divide-y divide-grey-10">
            {groupProfiles.map((p, i) => (
              <ProfileRow key={`${group.id}-${p.id}-${i}`} profile={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AISuggestionBlock({
  sortBy,
  onSortChange,
  onGenerate,
  onDismiss,
  generating,
  grouped,
}: {
  sortBy: SortBy;
  onSortChange: (s: SortBy) => void;
  onGenerate: () => void;
  onDismiss: () => void;
  generating: boolean;
  grouped: boolean;
}) {
  return (
    <div className="ai-border relative rounded-md p-4">
      <button
        onClick={onDismiss}
        aria-label="Dismiss AI suggestions"
        className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded text-grey-40 hover:bg-white/60 hover:text-grey-80"
      >
        <CloseIcon width={13} height={13} />
      </button>

      <div className="flex items-center gap-2">
        <h3 className="text-sm font-bold text-grey-100">AI group suggestion</h3>
        <span className="rounded-sm bg-purple-80/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-purple-80">
          New
        </span>
      </div>
      <p className="mt-1 text-xs text-grey-80">Choose how you&apos;d like to organize your profiles</p>

      <div className="mt-3 flex flex-wrap items-center gap-5">
        {sortOptions.map((opt) => (
          <label key={opt.value} className="flex cursor-pointer items-center gap-2 text-sm text-grey-100">
            <input
              type="radio"
              name="sortBy"
              checked={sortBy === opt.value}
              onChange={() => onSortChange(opt.value)}
              className="peer sr-only"
            />
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-grey-40 peer-checked:border-purple-80">
              <span className={`h-2 w-2 rounded-full ${sortBy === opt.value ? "bg-purple-80" : "bg-transparent"}`} />
            </span>
            {opt.label}
          </label>
        ))}
      </div>

      <div className="mt-3.5 flex items-center gap-4">
        <button
          onClick={onGenerate}
          disabled={generating}
          className="ai-border flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-bold disabled:opacity-70"
        >
          <Sparkles className="text-purple-80" width={15} height={15} />
          <span className="ai-text-gradient">
            {generating ? "Generating…" : grouped ? "Re-generate groups" : "Generate groups"}
          </span>
        </button>
        <a className="flex cursor-pointer items-center gap-1 text-sm font-bold text-blue-100 hover:text-blue-150">
          See how it works
          <ExternalLink width={13} height={13} />
        </a>
      </div>
    </div>
  );
}

function Tooltip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <span className="group/tt relative inline-flex">
      {children}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-grey-100 px-2.5 py-1.5 text-xs font-bold text-white opacity-0 shadow-md transition-opacity group-hover/tt:opacity-100">
        {label}
      </span>
    </span>
  );
}

export default function GroupOfProfilesPage() {
  const [sortBy, setSortBy] = useState<SortBy>("region");
  const [grouped, setGrouped] = useState(false);
  const [groups, setGroups] = useState<Group[]>([]);
  const [aiOpen, setAiOpen] = useState(true);
  const [generating, setGenerating] = useState(false);

  function handleGenerate() {
    setGenerating(true);
    setTimeout(() => {
      setGroups(generateGroups(sortBy));
      setGrouped(true);
      setGenerating(false);
    }, 900);
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <LeftRail active="none" />
      <SettingsNav />

      <main className="flex flex-1 flex-col bg-grey-bg">
        {/* Top bar */}
        <header className="flex h-[60px] shrink-0 items-center border-b border-grey-10 bg-white px-6">
          <span className="text-lg font-bold text-grey-100">Profile groups</span>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <section className="mx-auto max-w-[700px] rounded-md border border-grey-10 bg-white p-4">
            {/* Card header */}
            <div className="px-1">
              <h2 className="text-base font-bold text-grey-100">Groups &amp; profiles</h2>
              <p className="mt-1 text-sm leading-5 text-grey-60">
                The order you arrange your profiles &amp; groups will determine how they appear across various
                features, ensuring a streamlined navigation. Drag &amp; drop or select profiles to create groups.
              </p>
            </div>

            {/* Search + create new group (+ sparkles when AI dismissed) */}
            <div className="mt-4 flex items-center gap-3">
              <div className="flex flex-1 items-center gap-2 rounded-md border border-grey-20 px-3 py-2">
                <SearchIcon className="text-grey-40" width={14} height={14} />
                <input
                  placeholder="Search a profile"
                  className="w-full bg-transparent text-sm text-grey-100 placeholder:text-grey-40 focus:outline-none"
                />
              </div>
              <button className="flex items-center gap-1.5 rounded-md bg-blue-100 px-3 py-2 text-sm font-bold text-white hover:bg-blue-150">
                <FolderIcon width={15} height={15} /> Create new group
              </button>
              {!aiOpen && (
                <Tooltip label="Open AI grouping tool">
                  <button
                    onClick={() => setAiOpen(true)}
                    aria-label="Open AI grouping tool"
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-grey-20 hover:bg-grey-05"
                  >
                    <Sparkles className="text-purple-80" width={17} height={17} />
                  </button>
                </Tooltip>
              )}
            </div>

            {/* AI block */}
            {aiOpen && (
              <div className="mt-3">
                <AISuggestionBlock
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  onGenerate={handleGenerate}
                  onDismiss={() => setAiOpen(false)}
                  generating={generating}
                  grouped={grouped}
                />
              </div>
            )}

            {/* Profiles / groups */}
            <div className="mt-4 space-y-2.5">
              {grouped
                ? groups.map((g) => <GroupSection key={g.id} group={g} />)
                : profiles.map((p) => (
                    <div key={p.id} className="rounded-md border border-grey-10">
                      <ProfileRow profile={p} />
                    </div>
                  ))}
            </div>
          </section>
        </div>

        {/* Save bar */}
        <footer className="flex h-16 shrink-0 items-center justify-end gap-4 border-t border-grey-10 bg-white px-6">
          <button className="text-sm font-bold text-grey-80 hover:text-grey-100">Discard changes</button>
          <button className="rounded-md bg-orange-20 px-4 py-2 text-sm font-bold text-white">Save changes</button>
        </footer>
      </main>
    </div>
  );
}
