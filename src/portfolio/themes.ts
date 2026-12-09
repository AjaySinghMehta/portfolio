export const themes = [
  {
    id: "studio",
    name: "Studio",
    mode: "light",
    color: "#3058d6",
    surface: "#f7f8fc",
  },
  {
    id: "porcelain",
    name: "Porcelain",
    mode: "light",
    color: "#783ab2",
    surface: "#faf7fc",
  },
  {
    id: "paper",
    name: "Paper",
    mode: "light",
    color: "#9a461f",
    surface: "#fcf9f3",
  },
  {
    id: "glacier",
    name: "Glacier",
    mode: "light",
    color: "#12627c",
    surface: "#f1f8fb",
  },
  {
    id: "sage",
    name: "Sage",
    mode: "light",
    color: "#386747",
    surface: "#f4f8f1",
  },
  {
    id: "rose",
    name: "Rose",
    mode: "light",
    color: "#a13659",
    surface: "#fff5f7",
  },
  {
    id: "midnight",
    name: "Midnight",
    mode: "dark",
    color: "#9badff",
    surface: "#101522",
  },
  {
    id: "carbon",
    name: "Carbon",
    mode: "dark",
    color: "#ffb889",
    surface: "#191716",
  },
  {
    id: "forest",
    name: "Forest",
    mode: "dark",
    color: "#b9d997",
    surface: "#141c18",
  },
  {
    id: "aubergine",
    name: "Aubergine",
    mode: "dark",
    color: "#d7afff",
    surface: "#1b1424",
  },
  {
    id: "ocean",
    name: "Deep Ocean",
    mode: "dark",
    color: "#79d9d0",
    surface: "#0d1c25",
  },
  {
    id: "graphite",
    name: "Graphite",
    mode: "dark",
    color: "#dedee5",
    surface: "#18181b",
  },
] as const;
export type Theme = (typeof themes)[number]["id"];
export function validTheme(value: string | null): value is Theme {
  return themes.some((theme) => theme.id === value);
}
export function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem("ajay-portfolio-theme");
    return validTheme(saved) ? saved : "studio";
  } catch {
    return "studio";
  }
}
