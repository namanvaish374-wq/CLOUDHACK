"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
export function ThemeToggle() { const { theme, setTheme } = useTheme(); return <button aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="rounded-xl border border-border bg-white/60 p-2.5 transition hover:scale-105 dark:bg-slate-900/60">{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button>; }
