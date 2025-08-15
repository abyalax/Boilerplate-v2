import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (value: string) => {
  if (!value) return '';
  const intValue = parseInt(value);
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
  }).format(intValue);
};

export const convertCamelToTitleCase = (text: string | undefined) => {
  if (!text) return '';
  const result = text.replace(/([A-Z])/g, ' $1');
  return result.charAt(0).toUpperCase() + result.slice(1);
};

export function produce<T extends object>(state: T, cooking: (draft: T) => void): T {
  const draft = structuredClone(state); // ✅ deep clone
  cooking(draft); // ✅ memasak object
  return draft;
}

export function toTitleCase(str: string) {
  return str
    .toLowerCase()
    .split(/[\s-]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export type ExtractString<T> = T extends object ? { [K in keyof T]: ExtractString<T[K]> }[keyof T] : T;