export interface Program {
  id: string;
  title: string;
  level: string;
  duration: string;
  price: string;
  features: string[];
  active: boolean;
}

export interface Client {
  id: string;
  name: string;
  goal: string;
  progress: number;
  email: string;
  status: "active" | "paused" | "trial";
}

export interface ScheduleItem {
  id: string;
  title: string;
  time: string;
  trainer: string;
  status: "planned" | "done" | "skipped";
}

export interface ReportEntry {
  id: string;
  label: string;
  value: string;
  percent: number;
  direction: "up" | "down";
}

export const defaultPrograms: Program[] = [
  {
    id: "cycle-cruise",
    title: "Cycle Cruise",
    level: "Intermediate",
    duration: "6 weeks",
    price: "$34/mo",
    features: ["Neon interval training", "Beat-driven playlists", "Recovery tracking"],
    active: true,
  },
  {
    id: "synthetic-strength",
    title: "Synthetic Strength",
    level: "Advanced",
    duration: "8 weeks",
    price: "$42/mo",
    features: ["AI load balancing", "Power tempo sessions", "Performance analytics"],
    active: true,
  },
  {
    id: "retro-recovery",
    title: "Retro Recovery",
    level: "Beginner",
    duration: "4 weeks",
    price: "$24/mo",
    features: ["Gentle guided cooldowns", "Daily stretch reminders", "Mood-based recovery"],
    active: false,
  },
];

export const defaultClients: Client[] = [
  {
    id: "cl-1",
    name: "Nova Vega",
    goal: "Gain lean muscle",
    progress: 68,
    email: "nova.vega@retrofit.io",
    status: "active",
  },
  {
    id: "cl-2",
    name: "Ray Shift",
    goal: "Improve cardio",
    progress: 52,
    email: "ray.shift@retrofit.io",
    status: "trial",
  },
  {
    id: "cl-3",
    name: "Luna Pulse",
    goal: "Recover faster",
    progress: 83,
    email: "luna.pulse@retrofit.io",
    status: "paused",
  },
];

export const defaultSchedule: ScheduleItem[] = [
  {
    id: "s-1",
    title: "Sunset Strength Circuit",
    time: "Mon 19:00",
    trainer: "Echo",
    status: "planned",
  },
  {
    id: "s-2",
    title: "Neon Spin Burst",
    time: "Wed 08:30",
    trainer: "Pulse",
    status: "done",
  },
  {
    id: "s-3",
    title: "Glow Recovery Stretch",
    time: "Fri 21:00",
    trainer: "Nova",
    status: "planned",
  },
];

export const defaultReports: ReportEntry[] = [
  {
    id: "r-1",
    label: "Retention Rate",
    value: "92%",
    percent: 8,
    direction: "up",
  },
  {
    id: "r-2",
    label: "Weekly Engagement",
    value: "14.8k",
    percent: 12,
    direction: "up",
  },
  {
    id: "r-3",
    label: "New Signups",
    value: "236",
    percent: 5,
    direction: "down",
  },
];
