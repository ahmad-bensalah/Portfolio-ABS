import projectsRawText from "./projects.txt?raw";

export interface ProjectItem {
  name: string;
  pitch: string;        // one-line pitch shown under the name
  description: string;  // bullet text
  tech: string[];
  github: string;
  demo?: string;        // YouTube or live demo URL (optional)
  featured: boolean;    // explicitly set via "featured: yes" in projects.txt
  featuredRank: number; // order in the Featured tab
  category: string;
}

/**
 * Parses projects.txt so any edit in projects.txt
 * updates the projects across the entire website.
 *
 * Supported fields per [PROJECT] block:
 *   category / category_fr : group name (EN / FR)
 *   featured : yes | no
 *   featured_rank : order in the Featured tab
 *   tech     : comma-separated list (commas inside parentheses are kept)
 *   github   : GitHub URL (leave empty if none)
 *   demo     : YouTube / live demo URL (leave empty if none)
 *   name_en / pitch_en / desc_en : English title, pitch and bullet text
 *   name_fr / pitch_fr / desc_fr : French title, pitch and bullet text
 */
export function parseProjectsFromText(rawText: string): { en: ProjectItem[]; fr: ProjectItem[] } {
  const enProjects: ProjectItem[] = [];
  const frProjects: ProjectItem[] = [];

  const blocks = rawText.split(/\[PROJECT\]/i).slice(1);

  for (const block of blocks) {
    const fields: Record<string, string> = {};

    for (const rawLine of block.split("\n")) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;

      const colonIndex = line.indexOf(":");
      if (colonIndex === -1) continue;

      const key = line.slice(0, colonIndex).trim().toLowerCase();
      fields[key] = line.slice(colonIndex + 1).trim();
    }

    const name_en = fields.name_en || "";
    const name_fr = fields.name_fr || "";
    if (!name_en && !name_fr) continue;

    // Split on commas that are not inside parentheses: "Hadoop (HDFS, YARN)" stays one tag.
    const tech = (fields.tech || "")
      .split(/,(?![^()]*\))/)
      .map((t) => t.trim())
      .filter(Boolean);

    const common = {
      tech,
      github: fields.github || "",
      ...(fields.demo ? { demo: fields.demo } : {}),
      featured: (fields.featured || "").toLowerCase() === "yes",
      featuredRank: Number(fields.featured_rank) || 99,
    };

    enProjects.push({
      ...common,
      name: name_en || name_fr,
      pitch: fields.pitch_en || fields.pitch_fr || "",
      description: fields.desc_en || fields.desc_fr || "",
      category: fields.category || "Other",
    });

    frProjects.push({
      ...common,
      name: name_fr || name_en,
      pitch: fields.pitch_fr || fields.pitch_en || "",
      description: fields.desc_fr || fields.desc_en || "",
      category: fields.category_fr || fields.category || "Autres",
    });
  }

  return { en: enProjects, fr: frProjects };
}

export const parsedProjects = parseProjectsFromText(projectsRawText);
