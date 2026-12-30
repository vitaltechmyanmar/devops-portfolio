import { twMerge } from "tailwind-merge";

type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[]
  | Record<string, unknown>;

function classNames(...values: ClassValue[]): string {
  const classes: string[] = [];

  for (const value of values) {
    if (!value) continue;

    if (typeof value === "string" || typeof value === "number") {
      classes.push(String(value));
    } else if (Array.isArray(value)) {
      const nested = classNames(...value);
      if (nested) classes.push(nested);
    } else if (typeof value === "object") {
      for (const [name, enabled] of Object.entries(value)) {
        if (enabled) classes.push(name);
      }
    }
  }

  return classes.join(" ");
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(classNames(...inputs));
}
