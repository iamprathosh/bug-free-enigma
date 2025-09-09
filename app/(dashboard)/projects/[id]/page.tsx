import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ArrowLeft,
  Edit,
  MapPin,
  Calendar,
  DollarSign,
  Users,
  Package,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Plus,
} from "lucide-react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Real business data - would come from params.id in real implementation
const project = {
  id: "1",
  name: "Downtown Office Complex",
  description:
    "Modern 12-story office building with retail space on ground floor. The project includes underground parking, modern HVAC systems, and sustainable building materials throughout.",
  location: "123 Main Street, Downtown",
  start_date: "2024-01-15",
  end_date: "2024-12-15",
  budget: 450000,
  spent: 320000,
  status: "in-progress",
  completion: 85,
  project_manager: "John Smith",
  team_size: 12,
  priority: "high",
  category: "Commercial",
  created_at: "2024-01-10",
}

// Mock work orders for this project
const workOrders = [
  {
    id: "1",
    title: "Foundation Excavation",
    status: "completed",
    assigned_to: "Mike Johnson",
    due_date: "2024-02-15",
    priority: "high",
    completion: 100,
  },
  {
    id: "2",
    title: "Steel Frame Installation",
    status: "completed",
    assigned_to: "Sarah Davis",
    due_date: "2024-04-30",
    priority: "high",
    completion: 100,
  },
  {
    id: "3",
    title: "Electrical Rough-In",
    status: "in-progress",
    assigned_to: "Tom Wilson",
    due_date: "2024-06-15",
    priority: "medium",
    completion: 75,
  },
  {
    id: "4",
    title: "HVAC Installation",
    status: "pending",
    assigned_to: "Lisa Brown",
    due_date: "2024-07-30",
    priority: "medium",
    completion: 0,
  },
]

// Mock inventory usage for this project
const inventoryUsage = [
  {
    item_name: "Concrete Blocks - 8x8x16",
    quantity_used: 1200,
    unit_cost: 2.85,
    total_cost: 3420,
    date_used: "2024-02-20",
  },
  {
    item_name: "Steel Rebar #4 (1/2 inch)",
    quantity_used: 450,
    unit_cost: 12.5,
    total_cost: 5625,
    date_used: "2024-03-15",
  },
  {
    item_name: "Portland Cement - 94lb Bags",
    quantity_used: 180,
    unit_cost: 8.95,
    total_cost: 1611,
    date_used: "2024-02-25",
  },
  {
    item_name: "Lumber 2x4x8 Pressure Treated",
    quantity_used: 320,
    unit_cost: 6.25,
    total_cost: 2000,
    date_used: "2024-04-10",
  },
]

export default function ProjectDetailPage() {
  const budgetUsed = (project.spent / project.budget) * 100
  const daysRemaining = Math.ceil((new Date(project.end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
  const totalInventoryCost = inventoryUsage.reduce((sum, item) => sum + item.total_cost, 0)

  const statusColors = {
    planning: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    "in-progress": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "near-completion": "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    completed: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{project.name}</h1>
            <p className="text-muted-foreground">
              {project.category} • {project.location}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href={`/projects/${project.id}/edit`}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Project
            </Link>
          </Button>
          <Button asChild>
            <Link href={`/work-orders/new?project=${project.id}`}>
              <Plus className="mr-2 h-4 w-4" />
              Add Work Order
            </Link>
          </Button>
        </div>
      </div>

      {/* Project Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Project Status</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Badge className={statusColors[project.status as keyof typeof statusColors]}>
              {project.status.replace("-", " ")}
            </Badge>
            <p className="text-xs text-muted-foreground mt-2">{project.completion}% Complete</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Budget Status</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${project.spent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              {budgetUsed.toFixed(1)}% of ${project.budget.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Timeline</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{daysRemaining}</div>
            <p className="text-xs text-muted-foreground">{daysRemaining > 0 ? "days remaining" : "days overdue"}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Size</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{project.team_size}</div>
            <p className="text-xs text-muted-foreground">Active team members</p>
          </CardContent>
        </Card>
      </div>

      {/* Project Details */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Project Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Description</h4>
                <p className="text-muted-foreground">{project.description}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{project.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">PM: {project.project_manager}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    {new Date(project.start_date).toLocaleDateString()} -{" "}
                    {new Date(project.end_date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                  <Badge
                    variant={
                      project.priority === "high"
                        ? "destructive"
                        : project.priority === "medium"
                          ? "default"
                          : "secondary"
                    }
                  >
                    {project.priority} priority
                  </Badge>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Overall Progress</span>
                  <span className="font-medium">{project.completion}%</span>
                </div>
                <Progress value={project.completion} className="h-3" />
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="work-orders" className="space-y-4">
            <TabsList>
              <TabsTrigger value="work-orders">Work Orders</TabsTrigger>
              <TabsTrigger value="inventory">Inventory Usage</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
            </TabsList>

            <TabsContent value="work-orders">
              <Card>
                <CardHeader>
                  <CardTitle>Work Orders</CardTitle>
                  <CardDescription>Tasks and assignments for this project</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {workOrders.map((workOrder) => (
                      <div key={workOrder.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium">{workOrder.title}</h4>
                            <Badge
                              variant={
                                workOrder.status === "completed"
                                  ? "default"
                                  : workOrder.status === "in-progress"
                                    ? "secondary"
                                    : "outline"
                              }
                            >
                              {workOrder.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Assigned to {workOrder.assigned_to} • Due{" "}
                            {new Date(workOrder.due_date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{workOrder.completion}%</div>
                          <Progress value={workOrder.completion} className="w-20 h-2" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="inventory">
              <Card>
                <CardHeader>
                  <CardTitle>Inventory Usage</CardTitle>
                  <CardDescription>Materials consumed by this project</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item</TableHead>
                        <TableHead>Quantity Used</TableHead>
                        <TableHead>Unit Cost</TableHead>
                        <TableHead>Total Cost</TableHead>
                        <TableHead>Date Used</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {inventoryUsage.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{item.item_name}</TableCell>
                          <TableCell>{item.quantity_used.toLocaleString()}</TableCell>
                          <TableCell>${item.unit_cost.toFixed(2)}</TableCell>
                          <TableCell>${item.total_cost.toLocaleString()}</TableCell>
                          <TableCell>{new Date(item.date_used).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="timeline">
              <Card>
                <CardHeader>
                  <CardTitle>Project Timeline</CardTitle>
                  <CardDescription>Key milestones and deadlines</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div>
                        <h4 className="font-medium">Project Started</h4>
                        <p className="text-sm text-muted-foreground">
                          {new Date(project.start_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div>
                        <h4 className="font-medium">Current Phase: Construction</h4>
                        <p className="text-sm text-muted-foreground">85% complete</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                      <div>
                        <h4 className="font-medium">Project Completion</h4>
                        <p className="text-sm text-muted-foreground">
                          {new Date(project.end_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Budget Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Total Budget</span>
                  <span className="font-medium">${project.budget.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Spent</span>
                  <span className="font-medium text-red-600">${project.spent.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Remaining</span>
                  <span className="font-medium text-green-600">
                    ${(project.budget - project.spent).toLocaleString()}
                  </span>
                </div>
                <Progress value={budgetUsed} className="h-2" />
              </div>

              <div className="pt-4 border-t">
                <div className="flex justify-between text-sm">
                  <span>Inventory Costs</span>
                  <span className="font-medium">${totalInventoryCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Labor & Other</span>
                  <span className="font-medium">${(project.spent - totalInventoryCost).toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" asChild>
                <Link href={`/work-orders/new?project=${project.id}`}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Work Order
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <Link href={`/inventory/transactions/new?project=${project.id}`}>
                  <Package className="mr-2 h-4 w-4" />
                  Record Material Usage
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <Link href={`/projects/${project.id}/reports`}>
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Generate Report
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Project Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Schedule</span>
                <Badge variant={daysRemaining > 30 ? "default" : daysRemaining > 0 ? "secondary" : "destructive"}>
                  {daysRemaining > 0 ? "On Track" : "Overdue"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Budget</span>
                <Badge variant={budgetUsed < 90 ? "default" : budgetUsed < 100 ? "secondary" : "destructive"}>
                  {budgetUsed < 90 ? "Good" : budgetUsed < 100 ? "Watch" : "Over Budget"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Progress</span>
                <Badge
                  variant={project.completion > 75 ? "default" : project.completion > 50 ? "secondary" : "outline"}
                >
                  {project.completion > 75 ? "Excellent" : project.completion > 50 ? "Good" : "Behind"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
