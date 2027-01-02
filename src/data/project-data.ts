export interface ProjectType {
  id: number;
  title: string;
  description: string;
  urlLink: string;
  githubLink: string;
  tack: string[];
  thumbnail: string;
}

/**
 * Placeholder project entries for the Projects page.
 * Replace with real project metadata, thumbnails, and tech tags (`tack`).
 */
export const projectData: ProjectType[] = Array.from({ length: 10 }).map(
  (_, i): ProjectType => ({
    id: i + 1,
    title: `Project ${i + 1}`,
    description: `Description ${i + 1}`,
    urlLink: `https://example.com/${i + 1}`,
    tack: [],
    thumbnail: `https://example.com/${i + 1}`,
    githubLink: "https://github.com/herihermansyah?tab=repositories",
  }),
);
