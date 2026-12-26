"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, LayoutDashboard, Plus, Settings2 } from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
const links = [{ href: "/dashboard", label: "Overview", icon: LayoutDashboard }, { href: "/estimate", label: "New estimate", icon: Plus }, { href: "/dashboard#scenarios", label: "Scenarios", icon: BarChart3 }];
export function AppShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return <div className="mx-auto flex min-h-screen max-w-[1600px]">
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-border/70 bg-white/45 px-5 py-6 backdrop-blur-xl md:flex dark:bg-slate-950/35">
      <Brand/><p className="mb-3 mt-10 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Workspace</p><nav className="space-y-1">{links.map((item) => { const Icon = item.icon; const active = path === item.href || (item.href === "/dashboard#scenarios" && path === "/dashboard"); return <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition hover:bg-white/80 hover:text-slate-900 dark:hover:bg-slate-900", active && "bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-300")}><Icon size={17}/>{item.label}</Link>; })}</nav>
      <div className="mt-auto rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-4 dark:border-indigo-900 dark:from-indigo-950/60 dark:to-slate-900"><div className="mb-2 grid size-8 place-items-center rounded-lg bg-indigo-500 text-white"><Settings2 size={16}/></div><p className="text-sm font-semibold">Cloud clarity</p><p className="mt-1 text-xs leading-relaxed text-slate-500">Compare models before your next deploy.</p></div>
    </aside>
    <main className="min-w-0 flex-1 md:ml-64"><header className="sticky top-0 z-10 flex h-[68px] items-center justify-between border-b border-border/60 bg-white/55 px-5 backdrop-blur-xl sm:px-8 dark:bg-slate-950/35"><div className="md:hidden"><Brand/></div><div className="hidden text-sm text-slate-500 md:block">Cloud planning <span className="mx-2 text-slate-300">/</span><span className="text-slate-800 dark:text-slate-200">{path === "/estimate" ? "New estimate" : "Overview"}</span></div><div className="flex items-center gap-3"><span className="hidden text-xs text-slate-500 sm:inline">Hackathon 2026 · Problem 2</span><ThemeToggle/></div></header><div className="px-5 py-7 sm:px-8 lg:px-10">{children}</div></main>
  </div>;
}
