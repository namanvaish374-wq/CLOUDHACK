import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";

export const metadata: Metadata = { title: "CloudWise — Cloud cost, made clear", description: "Estimate cloud costs, model elasticity, and find the right service for your workload." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider><div className="min-h-screen mesh">{children}</div><Toaster richColors position="top-right" /></ThemeProvider></body></html>;
}
