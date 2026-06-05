import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

export const SearchIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5 14 14" />
  </svg>
);

export const PlusIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M8 3v10M3 8h10" />
  </svg>
);

export const ChevronDown = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m4 6 4 4 4-4" />
  </svg>
);

export const ChevronUp = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m4 10 4-4 4 4" />
  </svg>
);

export const ArrowLeft = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M13 8H3M7 4 3 8l4 4" />
  </svg>
);

export const CloseIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
);

export const MoreIcon = (props: IconProps) => (
  <svg {...base(props)} strokeWidth={0} fill="currentColor">
    <circle cx="3" cy="8" r="1.4" />
    <circle cx="8" cy="8" r="1.4" />
    <circle cx="13" cy="8" r="1.4" />
  </svg>
);

export const PencilIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M11 2.5 13.5 5 5.5 13H3v-2.5L11 2.5Z" />
  </svg>
);

export const FolderIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M2 4.5C2 3.7 2.7 3 3.5 3h2.7l1.3 1.5h5C13.3 4.5 14 5.2 14 6v5.5c0 .8-.7 1.5-1.5 1.5h-9C2.7 13 2 12.3 2 11.5v-7Z" />
  </svg>
);

export const DragHandle = (props: IconProps) => (
  <svg {...base(props)} strokeWidth={0} fill="currentColor">
    <circle cx="6" cy="4" r="1.2" />
    <circle cx="10" cy="4" r="1.2" />
    <circle cx="6" cy="8" r="1.2" />
    <circle cx="10" cy="8" r="1.2" />
    <circle cx="6" cy="12" r="1.2" />
    <circle cx="10" cy="12" r="1.2" />
  </svg>
);

export const ExternalLink = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M6 3H3.5v9.5H13V10M9 3h4v4M13 3 7.5 8.5" />
  </svg>
);

export const Sparkles = (props: IconProps) => (
  <svg {...base(props)} strokeWidth={0} fill="currentColor">
    <path d="M8 1.5l1.1 3.3a2 2 0 0 0 1.3 1.3L13.7 7.2l-3.3 1.1a2 2 0 0 0-1.3 1.3L8 12.9 6.9 9.6a2 2 0 0 0-1.3-1.3L2.3 7.2l3.3-1.1a2 2 0 0 0 1.3-1.3L8 1.5Z" />
    <path d="M12.8 10.4l.4 1.2 1.2.4-1.2.4-.4 1.2-.4-1.2-1.2-.4 1.2-.4.4-1.2Z" />
  </svg>
);

export const FilterIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M2.5 3.5h11l-4.3 5v4l-2.4 1.2v-5.2L2.5 3.5Z" />
  </svg>
);

export const SwapIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M4 3v10M4 13l-2-2M4 13l2-2M12 13V3M12 3l-2 2M12 3l2 2" />
  </svg>
);

export const HeartIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M8 13.5S2.5 10 2.5 6.2A2.7 2.7 0 0 1 8 4.6a2.7 2.7 0 0 1 5.5 1.6C13.5 10 8 13.5 8 13.5Z" />
  </svg>
);

export const ReplyIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M6 4 2.5 7.5 6 11M2.5 7.5H10a3.5 3.5 0 0 1 3.5 3.5v1" />
  </svg>
);

export const CheckCircle = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="8" cy="8" r="6" />
    <path d="m5.5 8 1.8 1.8L11 6" />
  </svg>
);

export const CommentIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M2.5 4.5C2.5 3.7 3.2 3 4 3h8c.8 0 1.5.7 1.5 1.5v5c0 .8-.7 1.5-1.5 1.5H6l-3 2.5V11H4c-.8 0-1.5-.7-1.5-1.5v-5Z" />
  </svg>
);

export const GearIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="8" cy="8" r="2" />
    <path d="M8 1.5v2M8 12.5v2M14.5 8h-2M3.5 8h-2M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4M12.6 12.6l-1.4-1.4M4.8 4.8 3.4 3.4" />
  </svg>
);
