import { getItems, type Item } from "./db";

export type SearchParams = { q?: string; category?: string; district?: string };

/** Lower-case and treat every kind of apostrophe the same, so "o'yin" finds "o‘yin". */
function normalize(text: string): string {
  return text.toLowerCase().replace(/[‘’ʻʼ`´']/g, "'");
}

/** Every word of q must appear in the title or description. Empty filters match everything. */
export async function searchItems({
  q = "",
  category = "",
  district = "",
}: SearchParams): Promise<Item[]> {
  const words = normalize(q).split(/\s+/).filter(Boolean);
  const items = await getItems();

  return items.filter((item) => {
    if (category && item.category !== category) return false;
    if (district && item.district !== district) return false;
    const text = normalize(`${item.title} ${item.description}`);
    return words.every((word) => text.includes(word));
  });
}

/** Builds /search?q=...&category=...&district=..., leaving out empty values. */
export function searchUrl(params: SearchParams): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) query.set(key, value);
  }
  const text = query.toString();
  return text ? `/search?${text}` : "/search";
}
