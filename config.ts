export const config = {
  targetUtilization: 0.7,
  minimumInstances: 1,
  scaleDelayHours: 1,
  hoursPerMonth: 730,
  daysPerMonth: 30,
  pricing: {
    vmSmall: { name: "VM Small", cpu: 2, memoryGB: 4, hourly: 4, capacity: 100 },
    vmMedium: { name: "VM Medium", cpu: 4, memoryGB: 8, hourly: 8, capacity: 200 },
    vmLarge: { name: "VM Large", cpu: 8, memoryGB: 16, hourly: 16, capacity: 400 },
    reservedDiscount: 0.4,
    paas: { hourly: 6, capacity: 150 },
    saasPerUserMonth: 150,
    storagePerGBMonth: 2,
    transferPerGB: 5,
    onPremCapex: 240000,
    onPremAmortizationMonths: 36,
    onPremMonthlyOperations: 3000
  }
} as const;
