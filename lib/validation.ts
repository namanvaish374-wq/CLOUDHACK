import { z } from "zod";

export const estimateSchema = z.object({
  name: z.string().trim().min(2, "Project name must be at least 2 characters").max(80),
  users: z.coerce.number().int().min(1).max(10000000),
  storageGB: z.coerce.number().min(0).max(10000000),
  dataOutGB: z.coerce.number().min(0).max(10000000),
  needsOSControl: z.boolean(),
  onCampus: z.boolean(),
  trafficCurve: z.array(z.object({ hour: z.number().int().min(0).max(23), requestsPerSecond: z.number().min(0).max(10000000) })).length(24)
}).refine((value) => new Set(value.trafficCurve.map((p) => p.hour)).size === 24, { message: "Traffic curve must include each hour exactly once", path: ["trafficCurve"] });

export type ValidEstimateInput = z.infer<typeof estimateSchema>;
