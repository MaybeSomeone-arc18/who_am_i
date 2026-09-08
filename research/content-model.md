# Content Model

To ensure the archive can grow without requiring a redesign, all data is structured around a flexible, relationship-driven content model. 

## Base Schema
Every content item, regardless of its type, adheres to this minimum schema:

```typescript
interface ContentItem {
  id: string;               // Unique identifier (e.g., 'proj-saartheye')
  title: string;            // The name of the piece
  type: ContentType;        // Enum: Project, Repo, Article, Essay, Event, Visual, Video, Experiment, Milestone
  category: string;         // High-level grouping (e.g., 'Engineering', 'Writing', 'Art')
  date: string | null;      // ISO Date or approximate timeframe (e.g., '2026-08' or 'Early 2026')
  status: ContentStatus;    // Enum: Completed, In Progress, Abandoned, Live
  shortDescription: string; // 1-2 sentence summary for lists/grids
  description: string;      // Markdown support for depth-on-demand
  tags: string[];           // Taxonomy tags for filtering
  source: string;           // Where the data originates (e.g., 'github', 'medium', 'local')
  externalUrl: string | null; // Link to live site, repo, or article
  media: MediaObject[];     // Array of images, videos, or iframe links
  featured: boolean;        // Whether to elevate this in the hierarchy
  depth: number;            // 1 (Glance), 2 (Read), 3 (Deep Dive) - controls progressive disclosure
  relatedItems: string[];   // Array of related ContentItem IDs
}

interface MediaObject {
  type: 'image' | 'video' | 'iframe' | 'excalidraw';
  url: string;
  altText: string;
}
```

## Relationship Support
Items connect to each other to create a web of context. Examples:
- **Project -> Article**: `saartheye-ai` (Project) connects to "The Guide That Sees for You" (Article).
- **Project -> GitHub**: `saartheye-ai` (Project) connects to its `saartheye-ai` (Repo).
- **Idea -> Project**: "Dear, Virtual Friends" (Experiment/Visual) connects to a future (Project).
- **Community -> Event**: "GDG" (Community) connects to "GDG Internal Hackathon" (Event).
- **Process -> Project**: The "32 submissions" terminal log (Experiment/Process) connects to the "Meta Hackathon" (Event).

When a user clicks on an Article, the UI can dynamically suggest "Projects mentioned in this article" based on the `relatedItems` array.

## Future Evolution Path

### V1: Manually Curated Content (Current Phase)
- The content model is represented as static JSON or Markdown with frontmatter.
- The data is hand-curated based on the initial research archaeology.
- Relationships are hardcoded.
- Fast, statically generated, zero dependencies.

### V2: Selected API Integrations
- Integration with the DEV.to API, Medium RSS, and GitHub API.
- A build step fetches the latest articles, repos, and follower counts, converting them into the `ContentItem` schema.
- Automatic tagging based on GitHub topics or DEV.to tags.
- Manual curation is still used for visual work and personal milestones.

### V3: Living Personal System
- The portfolio becomes a real-time reflection of his digital brain (e.g., syncing directly from Obsidian).
- When Sanskar writes a new note in Obsidian with a specific tag, a GitHub Action automatically publishes it as an `Experiment` or `Essay` node.
- Live telemetry: "Currently listening to Spotify," "Last commit 2 hours ago."
- Machine learning automatically infers relationships between new repos and existing essays based on semantic similarity.
