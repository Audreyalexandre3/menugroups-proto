import Link from "next/link";
import { ArrowLeft, SearchIcon, ChevronUp } from "./icons";

type Section = { title: string; emoji: string; items: string[]; activeItem?: string };

const sections: Section[] = [
  { title: "Personal", emoji: "🌐", items: ["Account details", "Notifications", "API Keys"] },
  {
    title: "Workspace name",
    emoji: "🟧",
    items: ["Informations", "Labels", "Group of profiles", "Social profiles & ad accounts"],
    activeItem: "Group of profiles",
  },
  { title: "Inbox", emoji: "📥", items: ["Automated moderation", "Custom inboxes", "Saved replies", "Reply suggestion"] },
  { title: "Publishing", emoji: "📅", items: ["Shared calendars", "PulseLink in bio", "Publishing timezones", "Approval workflows"] },
  { title: "Analytics", emoji: "📈", items: ["Google Analytics", "Scheduled reports", "Report timezones"] },
];

export function SettingsNav() {
  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-grey-10 bg-white">
      <div className="px-4 pt-3">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            aria-label="Back"
            className="flex h-9 w-9 items-center justify-center rounded-md text-grey-80 hover:bg-grey-05"
          >
            <ArrowLeft width={18} height={18} />
          </Link>
          <span className="text-lg font-bold text-grey-100">Settings</span>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-md border border-grey-20 px-3 py-2">
          <SearchIcon className="text-grey-40" width={14} height={14} />
          <input
            placeholder="Search settings..."
            className="w-full bg-transparent text-sm text-grey-100 placeholder:text-grey-40 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-2 flex-1 overflow-y-auto px-2 pb-4">
        {sections.map((sec) => (
          <div key={sec.title} className="mb-1">
            <div className="flex items-center gap-2 px-2 py-2">
              <span className="text-sm">{sec.emoji}</span>
              <span className="flex-1 text-sm font-bold text-grey-100">{sec.title}</span>
              <ChevronUp className="text-grey-40" width={14} height={14} />
            </div>
            {sec.items.map((item) => {
              const active = item === sec.activeItem;
              return (
                <div
                  key={item}
                  className={`mx-1 flex cursor-pointer items-center rounded-md px-3 py-1.5 text-sm ${
                    active ? "bg-blue-10 font-bold text-blue-150" : "text-grey-80 hover:bg-grey-05"
                  }`}
                >
                  {item}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </aside>
  );
}
