export interface InventoryAnalytics {
  totalValue: number
  totalItems: number
  lowStockItems: number
  monthlyGrowth: number
}

export interface ProjectAnalytics {
  activeProjects: number
  totalBudget: number
  totalSpent: number
  averageCompletion: number
}

export interface UsageAnalytics {
  topMaterials: Array<{
    name: string
    usage: number
    cost: number
    trend: string
  }>
  categoryTrends: Array<{
    category: string
    weeklyUsage: number[]
  }>
}

// Mock data functions - will be replaced with real Supabase queries
export async function getInventoryAnalytics(): Promise<InventoryAnalytics> {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 100))

  return {
    totalValue: 124500,
    totalItems: 1247,
    lowStockItems: 12,
    monthlyGrowth: 12.5,
  }
}

export async function getProjectAnalytics(): Promise<ProjectAnalytics> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  return {
    activeProjects: 8,
    totalBudget: 3090000,
    totalSpent: 2190000,
    averageCompletion: 72.4,
  }
}

export async function getUsageAnalytics(): Promise<UsageAnalytics> {
  await new Promise((resolve) => setTimeout(resolve, 100))

  return {
    topMaterials: [
      { name: "Concrete Blocks", usage: 2450, cost: 34500, trend: "+12%" },
      { name: "Steel Rebar", usage: 1890, cost: 28900, trend: "+8%" },
      { name: "Lumber 2x4", usage: 3200, cost: 19800, trend: "-3%" },
      { name: "Electrical Wire", usage: 890, cost: 15600, trend: "+15%" },
      { name: "Cement Bags", usage: 1200, cost: 12400, trend: "+5%" },
    ],
    categoryTrends: [
      { category: "concrete", weeklyUsage: [45, 52, 48, 61, 55, 67] },
      { category: "steel", weeklyUsage: [32, 38, 42, 35, 48, 52] },
      { category: "lumber", weeklyUsage: [28, 35, 31, 42, 38, 45] },
      { category: "electrical", weeklyUsage: [15, 22, 18, 25, 20, 28] },
    ],
  }
}

export function calculateInventoryTurnover(totalSold: number, averageInventory: number): number {
  return averageInventory > 0 ? totalSold / averageInventory : 0
}

export function calculateProjectROI(revenue: number, cost: number): number {
  return cost > 0 ? ((revenue - cost) / cost) * 100 : 0
}

export function calculateCostVariance(budgeted: number, actual: number): number {
  return budgeted > 0 ? ((actual - budgeted) / budgeted) * 100 : 0
}
