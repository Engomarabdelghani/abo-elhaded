import type { MenuItem } from "../types/menu";

export type OfferStatus = "none" | "upcoming" | "active" | "ended";

export function getOfferStatus(item: MenuItem, now = Date.now()): OfferStatus {
  if (!item.isOffer) return "none";
  if (item.offerEndDate && now >= new Date(item.offerEndDate).getTime()) return "ended";
  if (item.offerStartDate && now < new Date(item.offerStartDate).getTime()) return "upcoming";
  return "active";
}

export function formatOfferDay(date: string): string {
  return new Date(date).toLocaleDateString("ar-EG", { day: "numeric", month: "long", timeZone: "Africa/Cairo" });
}

export function formatOfferEndDate(item: MenuItem): string | null {
  if (!item.offerEndDate) return null;

  const date = new Date(item.offerEndDate);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
