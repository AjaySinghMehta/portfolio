import { useEffect, useRef, useState, type CSSProperties } from "react";
import { initialTheme, themes, type Theme } from "./themes";
import "./themes.css";

export default function ThemePicker() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const panel = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const selected = themes.find((item) => item.id === theme)!;
    document.documentElement.style.colorScheme = selected.mode;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", selected.surface);
    try {
      localStorage.setItem("ajay-portfolio-theme", theme);
    } catch {
      /* Selection still works when storage is unavailable. */
    }
  }, [theme]);
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (panel.current && !panel.current.contains(event.target as Node))
        panel.current.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);
  return (
    <details
      className="theme-picker"
      ref={panel}
      onKeyDown={(event) => {
        if (event.key === "Escape" && panel.current) {
          panel.current.open = false;
          panel.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label="Choose color theme">
        <span className="theme-glyph" aria-hidden="true">
          ◐
        </span>
        <span>Appearance</span>
      </summary>
      <div className="theme-popover">
        <div className="theme-heading">
          <strong>Make yourself at home.</strong>
          <span>{themes.length} palettes. Same engineer.</span>
        </div>
        {(["light", "dark"] as const).map((mode) => (
          <div
            className="theme-group"
            key={mode}
            role="group"
            aria-label={`${mode} themes`}
          >
            <p>{mode === "light" ? "Light themes" : "Dark themes"}</p>
            <div className="theme-options">
              {themes
                .filter((item) => item.mode === mode)
                .map((item) => (
                  <button
                    key={item.id}
                    aria-pressed={theme === item.id}
                    onClick={() => {
                      setTheme(item.id);
                    }}
                    style={
                      {
                        "--swatch-bg": item.surface,
                        "--swatch-accent": item.color,
                      } as CSSProperties
                    }
                  >
                    <span className="theme-swatch" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      <b>{theme === item.id ? "✓" : ""}</b>
                    </span>
                    <span>{item.name}</span>
                  </button>
                ))}
            </div>
          </div>
        ))}
        <p className="theme-note" role="status">
          {themes.find((item) => item.id === theme)?.name} selected · saved on
          this device
        </p>
      </div>
    </details>
  );
}
