export type ServiceModel = "IaaS" | "PaaS" | "SaaS";
export type DeploymentModel = "Public" | "Private" | "Hybrid" | "Community";
export type TrafficPoint = { hour: number; requestsPerSecond: number };
export type EstimateInput = {
  name: string;
  users: number;
  storageGB: number;
  dataOutGB: number;
  needsOSControl: boolean;
  onCampus: boolean;
  trafficCurve: TrafficPoint[];
};
export type CostBreakdown = { compute: number; storage: number; transfer: number; total: number };
export type EstimateResult = {
  recommendation: { serviceModel: ServiceModel; deploymentModel: DeploymentModel; reasons: string[]; summary: string };
  costs: { iaas: CostBreakdown; reserved: CostBreakdown; paas: CostBreakdown; saas: CostBreakdown; onPrem: CostBreakdown };
  charts: { traffic: { hour: number; requests: number }[]; instances: { hour: number; elastic: number; fixed: number }[]; costs: { model: string; monthly: number }[]; savings: { hour: number; cumulative: number }[]; breakEven: { month: number; cloud: number; onPrem: number }[] };
  elasticity: { hourlyInstances: number[]; fixedInstances: number; moneySaved: number; overProvisioningPercent: number; slaBreachHours: number };
  optimizer: { reservedInstances: number; onDemandInstances: number; monthlyCost: number };
};
