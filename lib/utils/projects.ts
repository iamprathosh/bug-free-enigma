export interface Project {
  id: string
  company_id: string
  name: string
  description?: string
  location?: string
  start_date?: string
  end_date?: string
  budget?: number
  status: "planning" | "in-progress" | "on-hold" | "near-completion" | "completed"
  project_manager_id?: string
  created_at: string
  updated_at: string
}

export interface WorkOrder {
  id: string
  company_id: string
  project_id: string
  title: string
  description?: string
  priority: "low" | "medium" | "high"
  status: "pending" | "in-progress" | "completed" | "cancelled"
  assigned_to?: string
  due_date?: string
  completed_at?: string
  created_by: string
  created_at: string
  updated_at: string
}

export function calculateProjectProgress(workOrders: WorkOrder[]): number {
  if (workOrders.length === 0) return 0

  const completedOrders = workOrders.filter((wo) => wo.status === "completed").length
  return (completedOrders / workOrders.length) * 100
}

export function calculateBudgetUsage(budget: number, spent: number): number {
  return budget > 0 ? (spent / budget) * 100 : 0
}

export function getProjectStatus(
  completion: number,
  budgetUsage: number,
  daysRemaining: number,
): "excellent" | "good" | "warning" | "critical" {
  if (budgetUsage > 100 || daysRemaining < 0) return "critical"
  if (budgetUsage > 90 || (daysRemaining < 7 && completion < 90)) return "warning"
  if (completion > 75 && budgetUsage < 85) return "excellent"
  return "good"
}

export function getDaysRemaining(endDate: string): number {
  return Math.ceil((new Date(endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
}

export function formatProjectDuration(startDate: string, endDate: string): string {
  const start = new Date(startDate)
  const end = new Date(endDate)
  const diffTime = Math.abs(end.getTime() - start.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays < 30) return `${diffDays} days`
  if (diffDays < 365) return `${Math.round(diffDays / 30)} months`
  return `${Math.round(diffDays / 365)} years`
}

export function getProjectsByStatus(projects: Project[], status: string): Project[] {
  if (status === "all") return projects
  return projects.filter((project) => project.status === status)
}

export function calculateTotalProjectValue(projects: Project[]): number {
  return projects.reduce((total, project) => total + (project.budget || 0), 0)
}

export function getProjectPriorityColor(priority: string): string {
  switch (priority) {
    case "high":
      return "text-red-600 border-red-200"
    case "medium":
      return "text-orange-600 border-orange-200"
    case "low":
      return "text-green-600 border-green-200"
    default:
      return "text-gray-600 border-gray-200"
  }
}

export function getStatusBadgeVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "completed":
      return "default"
    case "in-progress":
      return "secondary"
    case "planning":
      return "outline"
    case "on-hold":
      return "destructive"
    default:
      return "outline"
  }
}
