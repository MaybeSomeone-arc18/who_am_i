import { ContentItem } from "./content";

export interface YearGroup {
  id: string;
  year: string;
  items: ContentItem[];
}

export function groupContentByYears(items: ContentItem[]): YearGroup[] {
  const groups: Record<string, ContentItem[]> = {};

  items.forEach(item => {
    // Extract year from date (e.g., "2026-06" -> "2026")
    const year = item.date ? item.date.substring(0, 4) : "Pre-2024";
    
    if (!groups[year]) {
      groups[year] = [];
    }
    groups[year].push(item);
  });

  // Convert to array and sort by year descending
  return Object.keys(groups)
    .sort((a, b) => b.localeCompare(a))
    .map(year => ({
      id: `year-${year}`,
      year: year,
      items: groups[year]
    }));
}
