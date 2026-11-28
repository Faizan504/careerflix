import {
  Activity, Ban, Bell, Bot, Badge, BadgeCheck, Building, CalendarCheck, CalendarClock, ChartBar, ChartPie,
  CircleCheck, Clapperboard, ClipboardCheck, ClipboardList, Code, CopyX, CreditCard, Database, DoorOpen,
  Download, Eye, FileCheck, FilePen, FileText, FileUp, Gauge, Grip, Handshake, History, Image, Inbox,
  Kanban, KeyRound, Layers, LayoutTemplate, Link, ListChecks, ListOrdered, Lock, LogOut, Mail, Megaphone,
  MessageCircle, MessageSquareText, MessageSquareWarning, Mic, Palette, PenLine, Pencil, RefreshCcw, Scale,
  ScanSearch, Search, Share, Sheet, ShieldCheck, Sparkles, Timer, TrendingUp, Upload, UserPlus,
  UserRoundCheck, Users, Video, Webhook, Workflow, Zap, Send, type LucideProps,
} from "lucide-react";

function LinkedInGlyph(props: LucideProps) {
  const { size = 24, className, strokeWidth: _s, ...rest } = props;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} fill="currentColor" aria-hidden="true" {...rest}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

const icons = {
  activity: Activity, ban: Ban, bell: Bell, bot: Bot, badge: Badge, "badge-check": BadgeCheck, building: Building,
  "calendar-check": CalendarCheck, "calendar-clock": CalendarClock, "bar-chart": ChartBar, "pie-chart": ChartPie,
  "check-circle": CircleCheck, clapperboard: Clapperboard, "clipboard-check": ClipboardCheck, "clipboard-list": ClipboardList,
  code: Code, "copy-x": CopyX, "credit-card": CreditCard, database: Database, "door-open": DoorOpen, download: Download,
  eye: Eye, "file-check": FileCheck, "file-pen": FilePen, "file-text": FileText, "file-up": FileUp, gauge: Gauge,
  grip: Grip, handshake: Handshake, history: History, image: Image, inbox: Inbox, kanban: Kanban, "key-round": KeyRound,
  layers: Layers, "layout-template": LayoutTemplate, link: Link, "list-checks": ListChecks, "list-ordered": ListOrdered,
  lock: Lock, "log-out": LogOut, mail: Mail, megaphone: Megaphone, "message-circle": MessageCircle,
  "message-square-text": MessageSquareText, "message-square-warning": MessageSquareWarning, mic: Mic, palette: Palette,
  "pen-line": PenLine, pencil: Pencil, "refresh-ccw": RefreshCcw, scale: Scale, "scan-search": ScanSearch, search: Search,
  share: Share, sheet: Sheet, "shield-check": ShieldCheck, sparkles: Sparkles, timer: Timer, "trending-up": TrendingUp,
  upload: Upload, "user-plus": UserPlus, "user-round-check": UserRoundCheck, users: Users, video: Video, webhook: Webhook,
  workflow: Workflow, zap: Zap, send: Send, linkedin: LinkedInGlyph,
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = icons[name];
  return <C aria-hidden="true" {...props} />;
}
