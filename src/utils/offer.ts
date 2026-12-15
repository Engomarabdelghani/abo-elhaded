import type { MenuItem } from "../types/menu";

export function isOfferActive(item: MenuItem): boolean {
  if (!item.isOffer) return false;
  if (!item.offerEndDate) return true;

  return Date.now() < new Date(item.offerEndDate).getTime();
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
