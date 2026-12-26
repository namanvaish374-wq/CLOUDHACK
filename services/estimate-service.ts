import type { EstimateInput, EstimateResult } from "@/types";

export async function requestEstimate(input: EstimateInput): Promise<EstimateResult> {
  const response = await fetch("/api/estimate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) });
  const body = await response.json();
  if (!response.ok) throw new Error(body.error ?? "Could not calculate estimate");
  return body as EstimateResult;
}
