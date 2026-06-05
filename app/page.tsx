import { LeftRail } from "./components/LeftRail";
import { NudgeCard } from "./components/NudgeCard";
import { Avatar } from "./components/Avatar";
import {
  SearchIcon,
  FilterIcon,
  SwapIcon,
  GearIcon,
  HeartIcon,
  ReplyIcon,
  CheckCircle,
  CommentIcon,
  PlusIcon,
} from "./components/icons";
import type { Network } from "./lib/data";

const sidebarProfiles: { name: string; network: Network; count: number }[] = [
  { name: "Profile name - FR", network: "facebook", count: 3 },
  { name: "Profile name - SP", network: "facebook", count: 1 },
  { name: "Profile name - IT", network: "facebook", count: 3 },
  { name: "Profile name - FR", network: "instagram", count: 1 },
  { name: "Profile name - SP", network: "instagram", count: 3 },
  { name: "Profile name - IT", network: "instagram", count: 1 },
  { name: "Profile name - FR", network: "pinterest", count: 3 },
  { name: "Profile name - FR", network: "linkedin", count: 1 },
  { name: "Profile name - FR", network: "pinterest", count: 3 },
  { name: "Profile name - IT", network: "pinterest", count: 1 },
];

const reviewItems = [
  { name: "Ada Lux", time: "4 min. ago", text: "I was going to tell a joke about time travel, but you really didn't like it.", assigned: false },
  { name: "Dexter Velocity", time: "4 min. ago", text: "Just snagged a pair—these shoes are straight fire! 🔥", assigned: true },
  { name: "Luna Harmony", time: "4 min. ago", text: "Obsessed with my new NBs! Perfect blend of fashion and function.", assigned: false },
];

export default function InboxPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-white">
      <LeftRail active="inbox" />

      {/* Inbox sidebar */}
      <aside className="flex w-72 shrink-0 flex-col border-r border-grey-10">
        <div className="px-4 pt-4">
          <h1 className="text-lg font-bold text-grey-100">Inbox</h1>
          <div className="mt-3 flex items-center gap-2 rounded-md border border-grey-20 px-3 py-2">
            <SearchIcon className="text-grey-40" width={14} height={14} />
            <input
              placeholder="Search..."
              className="w-full bg-transparent text-sm text-grey-100 placeholder:text-grey-40 focus:outline-none"
            />
          </div>
        </div>

        <div className="px-4 pt-3">
          <NudgeCard />
        </div>

        <div className="mt-2 flex-1 overflow-y-auto px-2 py-1">
          {sidebarProfiles.map((p, i) => (
            <button
              key={i}
              className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left hover:bg-grey-05"
            >
              <Avatar network={p.network} />
              <span className="flex-1 truncate text-sm text-grey-100">{p.name}</span>
              <span className="text-xs font-bold text-grey-60">{p.count}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-grey-10 px-4 py-3">
          <span className="flex items-center gap-2 text-xs text-grey-80">
            <span className="h-2 w-2 rounded-full bg-green-100" />
            Online team members
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-grey-40 text-[10px] font-bold text-white ring-2 ring-white">
            +1
          </span>
        </div>
      </aside>

      {/* Review queue column */}
      <section className="flex w-[28rem] shrink-0 flex-col border-r border-grey-10 bg-grey-bg">
        <header className="flex items-center gap-3 border-b border-grey-10 bg-white px-4 py-3">
          <Avatar network="facebook" />
          <span className="text-sm font-bold text-grey-100">Agorapulse Facebook</span>
          <span className="text-sm text-grey-60">To review</span>
          <button className="ml-auto flex items-center gap-1.5 rounded-md border border-blue-100 px-2.5 py-1.5 text-xs font-bold text-blue-100">
            <FilterIcon width={13} height={13} />
            Filters
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-100 text-[10px] text-white">1</span>
          </button>
        </header>

        <div className="flex items-center gap-2 px-4 py-2.5">
          <span className="h-4 w-4 rounded border border-grey-20" />
          <CheckCircle className="text-grey-40" width={16} height={16} />
          <div className="ml-auto flex items-center gap-2 text-grey-40">
            <SearchIcon width={15} height={15} />
            <CommentIcon width={15} height={15} />
            <SwapIcon width={15} height={15} />
          </div>
        </div>

        <div className="flex-1 space-y-2.5 overflow-y-auto px-3 pb-4">
          {reviewItems.map((it, i) => (
            <article key={i} className="overflow-hidden rounded-md border border-grey-10 bg-white">
              {it.assigned && (
                <div className="flex items-center gap-1.5 bg-tag-orange-10 px-3 py-1.5 text-[11px] text-tag-orange-150">
                  <span className="h-3 w-3 rounded-full bg-tag-orange-150/70" />
                  Assigned to <span className="font-bold">Tom W.</span>
                </div>
              )}
              <div className="p-3">
                <div className="flex items-center gap-2">
                  <Avatar network="facebook" />
                  <span className="text-sm font-bold text-grey-100">{it.name}</span>
                  <span className="ml-auto text-xs text-grey-60">{it.time}</span>
                  <CommentIcon className="text-grey-40" width={15} height={15} />
                </div>
                <p className="mt-2 text-sm leading-5 text-grey-80">{it.text}</p>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-green-150">
                    <span className="h-3.5 w-3.5 rounded-sm bg-green-100" /> Positive
                  </span>
                  <span className="flex items-center gap-3 text-grey-40">
                    <HeartIcon width={15} height={15} />
                    <CheckCircle width={15} height={15} />
                  </span>
                </div>
              </div>
            </article>
          ))}
          <p className="py-2 text-center text-xs italic text-grey-60">3 items</p>
        </div>
      </section>

      {/* Conversation column */}
      <section className="flex flex-1 flex-col bg-white">
        <div className="h-12 bg-grey-100" />
        <div className="border-b border-grey-10 px-6 py-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold text-grey-80">
              <HeartIcon className="text-orange-100" width={14} height={14} /> 12
            </span>
            <a className="text-xs font-bold text-blue-100">View on f</a>
          </div>
          <div className="mt-3 flex gap-8 text-sm text-grey-80">
            <button className="flex items-center gap-1.5"><ReplyIcon width={15} height={15} /> Reply</button>
            <button className="flex items-center gap-1.5"><HeartIcon width={15} height={15} /> Like</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-bold text-grey-100">Replies</span>
            <a className="text-xs text-grey-60 underline">Previous comments</a>
          </div>
          <div className="rounded-md border border-blue-100 p-3">
            <div className="flex items-center gap-2">
              <Avatar network="facebook" />
              <div>
                <p className="text-sm font-bold text-grey-100">Ada Lux</p>
                <p className="text-xs text-grey-60">Jun 14 2023, 11h23</p>
              </div>
              <GearIcon className="ml-auto text-grey-40" width={15} height={15} />
            </div>
            <p className="mt-2 text-sm leading-5 text-grey-80">
              I was going to tell a joke about time travel, but you really didn&apos;t like it. Too bad...
            </p>
            <div className="mt-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold text-green-150">
                <span className="h-3.5 w-3.5 rounded-sm bg-green-100" /> Positive
              </span>
              <a className="text-xs font-bold text-blue-100">View on f</a>
            </div>
          </div>

          <div className="mt-4 flex gap-8 border-b border-grey-10 pb-3 text-sm text-grey-80">
            <button className="flex items-center gap-1.5"><ReplyIcon width={15} height={15} /> Reply</button>
            <button className="flex items-center gap-1.5"><HeartIcon width={15} height={15} /> Like</button>
            <button className="flex items-center gap-1.5"><CheckCircle width={15} height={15} /> Review</button>
          </div>

          <div className="mt-4 rounded-md border border-grey-20 p-3">
            <textarea
              rows={2}
              placeholder="Write a reply here..."
              className="w-full resize-none bg-transparent text-sm text-grey-100 placeholder:text-grey-40 focus:outline-none"
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs font-bold text-green-150">2000</span>
              <button className="flex items-center gap-1 rounded-md bg-blue-100 px-4 py-1.5 text-sm font-bold text-white">
                Send
              </button>
            </div>
          </div>
          <button className="mt-3 flex items-center gap-2 text-sm text-grey-80">
            <PlusIcon width={14} height={14} /> Add label
          </button>
        </div>
      </section>
    </div>
  );
}
