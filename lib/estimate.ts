import { config } from "@/config";
import type { CostBreakdown, EstimateInput, EstimateResult, ServiceModel, DeploymentModel } from "@/types";

const round = (n: number) => Math.round(n * 100) / 100;
function breakdown(compute: number, storage: number, transfer: number): CostBreakdown {
  return { compute: round(compute), storage: round(storage), transfer: round(transfer), total: round(compute + storage + transfer) };
}
function recommend(input: EstimateInput): EstimateResult["recommendation"] {
  let serviceModel: ServiceModel;
  if (input.needsOSControl) serviceModel = "IaaS";
  else if (input.users >= 300 || (input.storageGB >= 2000 && input.users >= 100)) serviceModel = "SaaS";
  else serviceModel = "PaaS";
  let deploymentModel: DeploymentModel;
  if (input.onCampus) deploymentModel = "Private";
  else if (input.needsOSControl && input.users > 500) deploymentModel = "Hybrid";
  else deploymentModel = "Public";
  const reasons = [
    input.needsOSControl ? "OS level access is required, so IaaS provides the needed control." : serviceModel === "SaaS" ? "A larger user base makes managed SaaS the simplest fit." : "No OS access is required, so managed PaaS reduces operational overhead.",
    input.onCampus ? "On campus access is required, so private cloud keeps workloads in the controlled environment." : deploymentModel === "Hybrid" ? "A hybrid footprint balances control with elastic public capacity." : "No campus restriction was selected, so public cloud offers the most flexible starting point."
  ];
  return { serviceModel, deploymentModel, reasons, summary: `${serviceModel} on ${deploymentModel.toLowerCase()} cloud is the recommended starting point.` };
}

export function estimate(input: EstimateInput): EstimateResult {
  const p = config.pricing;
  const points = [...input.trafficCurve].sort((a, b) => a.hour - b.hour);
  const capacity = p.vmMedium.capacity * config.targetUtilization;
  const requiredInstances = points.map((point) => Math.max(config.minimumInstances, Math.ceil(point.requestsPerSecond / capacity)));
  const hourlyInstances = requiredInstances.map((required, hour) => hour === 0 ? config.minimumInstances : Math.max(config.minimumInstances, requiredInstances[hour - config.scaleDelayHours] ?? required));
  const fixedInstances = Math.max(config.minimumInstances, ...requiredInstances);
  const totalInstanceHours = hourlyInstances.reduce((sum, n) => sum + n, 0);
  const averageInstances = totalInstanceHours / 24;
  const iaasCompute = averageInstances * p.vmMedium.hourly * config.hoursPerMonth;
  const storage = input.storageGB * p.storagePerGBMonth;
  const transfer = input.dataOutGB * p.transferPerGB;
  const fixedCost = breakdown(fixedInstances * p.vmMedium.hourly * config.hoursPerMonth, storage, transfer);
  const iaas = breakdown(iaasCompute, storage, transfer);
  const reserved = breakdown(iaasCompute * (1 - p.reservedDiscount), storage, transfer);
  const paasCompute = Math.max(1, Math.ceil(Math.max(...points.map((x) => x.requestsPerSecond)) / (p.paas.capacity * config.targetUtilization))) * p.paas.hourly * config.hoursPerMonth;
  const paas = breakdown(paasCompute, storage, transfer);
  const saas = breakdown(input.users * p.saasPerUserMonth, storage, transfer);
  const onPrem = breakdown(p.onPremCapex / p.onPremAmortizationMonths + p.onPremMonthlyOperations, storage, transfer);
  const hourlyCost = hourlyInstances.map((count) => count * p.vmMedium.hourly);
  let cumulative = 0;
  const savings = hourlyCost.map((cost, hour) => { cumulative += (fixedInstances * p.vmMedium.hourly - cost) * config.daysPerMonth; return { hour, cumulative: round(cumulative) }; });
  const cloudMonthly = reserved.total;
  const breakEven = Array.from({ length: 37 }, (_, index) => ({ month: index, cloud: round(cloudMonthly * index), onPrem: round(p.onPremCapex + (p.onPremMonthlyOperations + storage + transfer) * index) }));
  const peak = Math.max(...hourlyInstances);
  const reservedInstances = Math.min(peak, Math.max(0, Math.floor(averageInstances)));
  const optimizer = { reservedInstances, onDemandInstances: peak - reservedInstances, monthlyCost: round((reservedInstances * p.vmMedium.hourly * (1 - p.reservedDiscount) + (peak - reservedInstances) * p.vmMedium.hourly) * config.hoursPerMonth) };
  const recommended = recommend(input);
  const costs = { iaas, reserved, paas, saas, onPrem };
  return {
    recommendation: recommended, costs,
    charts: {
      traffic: points.map((point) => ({ hour: point.hour, requests: point.requestsPerSecond })),
      instances: points.map((point, index) => ({ hour: point.hour, elastic: hourlyInstances[index], fixed: fixedInstances })),
      costs: [{ model: "IaaS", monthly: iaas.total }, { model: "Reserved", monthly: reserved.total }, { model: "PaaS", monthly: paas.total }, { model: "SaaS", monthly: saas.total }, { model: "On prem", monthly: onPrem.total }],
      savings, breakEven
    },
    elasticity: { hourlyInstances, fixedInstances, moneySaved: round(Math.max(0, fixedCost.total - iaas.total)), overProvisioningPercent: round(((fixedInstances * 24 - totalInstanceHours) / (fixedInstances * 24)) * 100), slaBreachHours: hourlyInstances.filter((count, hour) => count * capacity < points[hour].requestsPerSecond).length },
    optimizer
  };
}
