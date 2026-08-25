"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon, Laptop } from "lucide-react";

type ThemeMode = "system" | "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("system");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = (localStorage.getItem("portfolio-theme") as ThemeMode) || "system";
    setTheme(savedTheme);
    applyTheme(savedTheme);

    // Listen to system preference changes
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      const current = (localStorage.getItem("portfolio-theme") as ThemeMode) || "system";
      if (current === "system") {
        applyTheme("system");
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const applyTheme = (mode: ThemeMode) => {
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else if (mode === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.remove("dark");
      root.classList.remove("light");
    }
  };

  const cycleTheme = () => {
    let next: ThemeMode = "system";
    if (theme === "system") next = "dark";
    else if (theme === "dark") next = "light";
    else next = "system";

    setTheme(next);
    localStorage.setItem("portfolio-theme", next);
    applyTheme(next);
  };

  if (!mounted) {
    return <div className="w-7 h-7" />;
  }

  return (
    <button
      onClick={cycleTheme}
      className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] border border-[var(--border-editorial)] transition-colors flex items-center justify-center gap-1"
      title={`Current Theme: ${theme.toUpperCase()} (Click to change)`}
      aria-label={`Toggle theme (Current: ${theme})`}
    >
      {theme === "system" ? (
        <Laptop className="h-3.5 w-3.5" />
      ) : theme === "dark" ? (
        <Moon className="h-3.5 w-3.5 text-[#34d399]" />
      ) : (
        <Sun className="h-3.5 w-3.5 text-[#f59e0b]" />
      )}
    </button>
  );
}
