import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import calendar from "dayjs/plugin/calendar";

dayjs.extend(relativeTime);
dayjs.extend(calendar);

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

function getRandomName() {
  const firstNames = ["Alex", "John", "Maria", "Sofia", "Daniel", "Emma", "Michael", "Luna"];
  const lastNames = ["Smith", "Johnson", "Brown", "Davis", "Miller", "Wilson", "Moore", "Taylor"];

  const first = firstNames[Math.floor(Math.random() * firstNames.length)];
  const last = lastNames[Math.floor(Math.random() * lastNames.length)];

  return `${first} ${last}`;
}

export function createUser() {
  const seed = Math.floor(Math.random() * 10000)
  const userId = `ID-${seed}`
  const name = getRandomName();

  return {
    userId,
    name,
    avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${userId}`
  }
}

export function chatTime(date?: string | Date | number) {
  if(!date) return null
  const d = dayjs(date);
  const now = dayjs();

  const diffSec = now.diff(d, "second");
  const diffMin = now.diff(d, "minute");
  const diffDay = now.diff(d, "day");

  if (diffSec < 30) return "now";
  if (diffMin < 1) return "a min ago";
  if (diffMin < 60) return d.fromNow();
  if (diffDay === 0) return d.format("HH:mm");
  if (diffDay === 1) return `Yesterday, ${d.format("HH:mm")}`;
  return d.format("MMM D, HH:mm");
}