import projectsData from "../content/projects.json";
import writingData from "../content/writing.json";
import timelineData from "../content/timeline.json";
import creativeData from "../content/creative.json";

export interface ContentItem {
  id: string;
  title: string;
  type: string; // "Project", "Milestone", "Event", "Photography", "Article" etc
  category: string; // "Build", "Journey", "Creative", "Writing"
  date: string | null;
  status?: string;
  shortDescription?: string;
  description: string;
  tags?: string[];
  source?: string;
  externalUrl?: string | null;
  media?: Record<string, unknown>[];
  featured?: boolean;
  depth?: number;
  relatedItems?: string[];
  
  // creative specific
  format?: string;
  tool?: string;
  tools?: string[];
}

export function getAllContent(): ContentItem[] {
  const allContent = [
    ...(projectsData as ContentItem[]),
    ...(writingData as ContentItem[]),
    ...(timelineData as ContentItem[]),
    ...(creativeData as ContentItem[])
  ];
  
  // Sort by date (descending), putting items without dates at the end
  return allContent.sort((a, b) => {
    if (!a.date && !b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return b.date.localeCompare(a.date);
  });
}
