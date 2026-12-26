"use client";
import { useCallback, useEffect, useState } from "react";
export type SavedScenario = { id: string; name: string; users: number; storageGB: number; dataOutGB: number; createdAt: string; recommendation: Record<string, unknown> };
export function useScenarios() {
  const [scenarios, setScenarios] = useState<SavedScenario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const refresh = useCallback(async () => {
    setLoading(true); setError(null);
    try { const response = await fetch("/api/scenario", { cache: "no-store" }); const body = await response.json(); if (!response.ok) throw new Error(body.error ?? "Could not load scenarios"); setScenarios(body.scenarios); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Could not load scenarios"); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);
  return { scenarios, loading, error, refresh };
}
