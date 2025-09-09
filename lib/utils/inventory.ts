export interface InventoryItem {
  id: string
  company_id: string
  name: string
  description?: string
  category: string
  unit_of_measure: string
  current_stock: number
  min_stock_level: number
  max_stock_level?: number
  current_unit_cost: number
  moving_avg_unit_cost: number
  total_cost: number
  location?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface InventoryTransaction {
  id: string
  company_id: string
  item_id: string
  project_id?: string
  transaction_type: "purchase" | "usage" | "adjustment" | "transfer"
  quantity: number
  unit_cost?: number
  total_cost?: number
  reference_number?: string
  notes?: string
  created_by: string
  created_at: string
}

export function calculateMovingAverageUnitCost(
  currentStock: number,
  currentTotalCost: number,
  newQuantity: number,
  newUnitCost: number,
): number {
  const newTotalStock = currentStock + newQuantity
  const newTotalCost = currentTotalCost + newQuantity * newUnitCost

  return newTotalStock > 0 ? newTotalCost / newTotalStock : newUnitCost
}

export function getStockStatus(
  currentStock: number,
  minLevel: number,
  maxLevel?: number,
): "low" | "normal" | "high" | "out" {
  if (currentStock <= 0) return "out"
  if (currentStock <= minLevel) return "low"
  if (maxLevel && currentStock >= maxLevel) return "high"
  return "normal"
}

export function getStockStatusColor(status: string): string {
  switch (status) {
    case "out":
      return "text-red-600"
    case "low":
      return "text-orange-600"
    case "high":
      return "text-blue-600"
    default:
      return "text-green-600"
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

export function formatQuantity(quantity: number, unit: string): string {
  return `${quantity.toLocaleString()} ${unit}`
}

export function calculateInventoryValue(items: InventoryItem[]): number {
  return items.reduce((total, item) => total + item.total_cost, 0)
}

export function getLowStockItems(items: InventoryItem[]): InventoryItem[] {
  return items.filter((item) => item.current_stock <= item.min_stock_level)
}

export function getInventoryByCategory(items: InventoryItem[]): Record<string, InventoryItem[]> {
  return items.reduce(
    (acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = []
      }
      acc[item.category].push(item)
      return acc
    },
    {} as Record<string, InventoryItem[]>,
  )
}
