export const categories = [
  "Voice AI",
  "Agent systems",
  "Product engineering",
  "Data & analytics",
] as const;
export const statuses = [
  "Professional work",
  "In progress",
  "Prototype",
  "Personal project",
] as const;
export type Project = {
  id: string;
  name: string;
  title: string;
  category: string;
  status: string;
  description: string;
  tags: string[];
  challenge: string;
  contribution: string;
  tradeoff: string;
  outcome: string;
  role?: string;
  repoUrl?: string;
  demoUrl?: string;
};
export const PROJECT_STORAGE_KEY = "ajay-portfolio-projects-v1";
export function safeProjectUrl(value: string): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}
// Import is an untrusted boundary: retain only known fields and validate before changing state.
export function parseProjects(raw: string): Project[] {
  if (raw.length > 200_000)
    throw new Error("Keep the project file below 200 KB.");
  const data = JSON.parse(raw);
  if (
    !data ||
    data.version !== 1 ||
    !Array.isArray(data.projects) ||
    data.projects.length > 40
  )
    throw new Error("Use a version 1 portfolio export with up to 40 projects.");
  const ids = new Set<string>();
  return data.projects.map((item: Record<string, unknown>) => {
    if (!item || typeof item !== "object")
      throw new Error("Each project must be an object.");
    const p: Record<string, unknown> = {};
    for (const key of [
      "id",
      "name",
      "title",
      "category",
      "status",
      "description",
      "challenge",
      "contribution",
      "tradeoff",
      "outcome",
    ]) {
      const v = item[key];
      const limit = ["id", "name", "title", "category", "status"].includes(key)
        ? 120
        : 1200;
      if (typeof v !== "string" || !v.trim() || v.length > limit)
        throw new Error(
          `Provide ${key} (up to ${limit} characters) for every project.`,
        );
      p[key] = v.trim();
    }
    if (!/^[a-z0-9-]+$/.test(p.id as string) || ids.has(p.id as string))
      throw new Error(
        "Project IDs must be unique lowercase letters, numbers, or hyphens.",
      );
    ids.add(p.id as string);
    if (
      !(categories as readonly string[]).includes(p.category as string) ||
      !(statuses as readonly string[]).includes(p.status as string)
    )
      throw new Error("Choose one of the supported categories and statuses.");
    if (
      !Array.isArray(item.tags) ||
      item.tags.length > 8 ||
      item.tags.some((t) => typeof t !== "string" || !t.trim() || t.length > 40)
    )
      throw new Error("Use up to 8 technology tags, each under 40 characters.");
    p.tags = [...new Set(item.tags.map((t) => (t as string).trim()))];
    for (const key of ["role", "repoUrl", "demoUrl"]) {
      const v = item[key] ?? "";
      if (typeof v !== "string" || v.length > (key === "role" ? 120 : 500))
        throw new Error(`Check the ${key} field.`);
      if (key !== "role" && !safeProjectUrl(v.trim()))
        throw new Error(
          "Project links must be HTTPS URLs without embedded credentials.",
        );
      p[key] = v.trim();
    }
    return p as Project;
  });
}
export function serializeProjects(projects: Project[]) {
  return JSON.stringify({ version: 1, contentRevision: 3, projects }, null, 2);
}
export function loadProjects(
  defaults: Project[],
  previousDefaults: Project[] = [],
  revisionTwoDefaults: Project[] = [],
): {
  projects: Project[];
  warning: string;
} {
  try {
    const raw = localStorage.getItem(PROJECT_STORAGE_KEY);
    if (!raw) return { projects: defaults, warning: "" };
    let saved = parseProjects(raw);
    const revision = JSON.parse(raw).contentRevision;
    const baseline = revision === 2 ? revisionTwoDefaults : previousDefaults;
    if ((!revision || revision < 3) && baseline.length) {
      // Update only unchanged starter fields. Preserve edited fields, custom
      // projects, intentional removals, and unreadable storage.
      const completeStarterSet = baseline.every((old) =>
        saved.some((p) => p.id === old.id),
      );
      saved = saved.map((p) => {
        const old = baseline.find((item) => item.id === p.id);
        const current = defaults.find((item) => item.id === p.id);
        if (!old || !current) return p;
        return Object.fromEntries(
          Object.keys(p).map((field) => {
            const key = field as keyof Project;
            return [
              key,
              JSON.stringify(p[key]) === JSON.stringify(old[key] ?? "")
                ? (current[key] ?? "")
                : p[key],
            ];
          }),
        ) as Project;
      });
      if (completeStarterSet)
        saved.push(
          ...defaults.filter(
            (p) =>
              !baseline.some((old) => old.id === p.id) &&
              !saved.some((item) => item.id === p.id),
          ),
        );
    }
    return { projects: saved, warning: "" };
  } catch {
    return {
      projects: defaults,
      warning:
        "Saved projects could not be loaded. Showing the original collection. Import a valid backup to recover your work. The unreadable saved data remains untouched until your next save.",
    };
  }
}
