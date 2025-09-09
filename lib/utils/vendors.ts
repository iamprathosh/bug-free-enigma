export interface Vendor {
  id: string
  company_id: string
  name: string
  contact_person?: string
  email?: string
  phone?: string
  address?: string
  payment_terms?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface PurchaseOrder {
  id: string
  company_id: string
  vendor_id: string
  project_id?: string
  po_number: string
  status: "draft" | "pending" | "approved" | "delivered" | "cancelled" | "overdue"
  order_date: string
  expected_delivery_date?: string
  total_amount: number
  notes?: string
  created_by: string
  created_at: string
  updated_at: string
}

export interface PurchaseOrderItem {
  id: string
  purchase_order_id: string
  item_id: string
  quantity: number
  unit_cost: number
  total_cost: number
  received_quantity: number
  created_at: string
}

export function calculateVendorRating(orders: PurchaseOrder[]): number {
  if (orders.length === 0) return 0

  const deliveredOrders = orders.filter((order) => order.status === "delivered")
  const onTimeDeliveries = deliveredOrders.filter((order) => {
    if (!order.expected_delivery_date) return true
    return new Date(order.expected_delivery_date) >= new Date()
  })

  const onTimeRate = deliveredOrders.length > 0 ? onTimeDeliveries.length / deliveredOrders.length : 0
  return Math.min(5, Math.max(1, onTimeRate * 5))
}

export function getVendorPerformance(rating: number): "excellent" | "good" | "average" | "poor" {
  if (rating >= 4.5) return "excellent"
  if (rating >= 3.5) return "good"
  if (rating >= 2.5) return "average"
  return "poor"
}

export function calculateTotalSpent(orders: PurchaseOrder[]): number {
  return orders.reduce((total, order) => total + order.total_amount, 0)
}

export function getOverdueOrders(orders: PurchaseOrder[]): PurchaseOrder[] {
  return orders.filter((order) => {
    if (order.status === "delivered" || order.status === "cancelled") return false
    if (!order.expected_delivery_date) return false
    return new Date(order.expected_delivery_date) < new Date()
  })
}

export function getDaysOverdue(expectedDate: string): number {
  return Math.ceil((new Date().getTime() - new Date(expectedDate).getTime()) / (1000 * 60 * 60 * 24))
}

export function generatePONumber(): string {
  const year = new Date().getFullYear()
  const month = String(new Date().getMonth() + 1).padStart(2, "0")
  const day = String(new Date().getDate()).padStart(2, "0")
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0")

  return `PO-${year}${month}${day}-${random}`
}

export function getPaymentTermsDays(terms: string): number {
  const match = terms.match(/Net (\d+)/)
  return match ? Number.parseInt(match[1]) : 0
}

export function calculatePaymentDueDate(orderDate: string, paymentTerms: string): string {
  const days = getPaymentTermsDays(paymentTerms)
  const dueDate = new Date(orderDate)
  dueDate.setDate(dueDate.getDate() + days)
  return dueDate.toISOString().split("T")[0]
}

export function getVendorsByCategory(vendors: Vendor[], category: string): Vendor[] {
  // This would typically filter by a categories field in the vendor record
  // For now, returning all vendors as the mock data doesn't have categories
  return vendors.filter((vendor) => vendor.is_active)
}

export function formatVendorAddress(address?: string): string {
  if (!address) return "No address provided"
  return address.length > 50 ? `${address.substring(0, 50)}...` : address
}

export function getVendorStatusColor(isActive: boolean): string {
  return isActive ? "text-green-600" : "text-gray-400"
}

export function sortVendorsByPerformance(vendors: Vendor[]): Vendor[] {
  // This would typically sort by actual performance metrics
  // For now, sorting by active status and name
  return vendors.sort((a, b) => {
    if (a.is_active && !b.is_active) return -1
    if (!a.is_active && b.is_active) return 1
    return a.name.localeCompare(b.name)
  })
}
