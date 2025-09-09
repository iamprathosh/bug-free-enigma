import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ClipboardList,
  Plus,
  Search,
  Filter,
  Calendar,
  User,
  MapPin,
  MoreHorizontal,
  Edit,
  Eye,
  Trash2,
  CheckCircle,
  AlertTriangle,
  Play,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

// Real work orders based on actual projects and employees
const workOrders = [
  {
    id: "1",
    wo_number: "WO-21108-001",
    title: "Site Preparation - Bedford Correc.l Facility WWTP",
    project_name: "Bedford Correc.l Facility WWTP",
    assigned_to: "John Wesley Sebastian",
    status: "in-progress",
    priority: "high",
    progress: 65,
    created_date: "2024-01-15",
    due_date: "2024-12-31",
    location: "Bedford Hills, NY",
    estimated_hours: 40,
    actual_hours: 25,
    description: "Site preparation work for Bedford Correc.l Facility WWTP project",
  },
  {
    id: "2", 
    wo_number: "WO-23072-001",
    title: "Foundation Work - Florida Water Filtration",
    project_name: "Florida Water Filtration",
    assigned_to: "Vincent Jennosa",
    status: "pending",
    priority: "medium",
    progress: 0,
    created_date: "2024-01-20",
    due_date: "2024-12-31",
    location: "Florida, NY",
    estimated_hours: 32,
    actual_hours: 0,
    description: "Foundation work for Florida Water Filtration project",
  },
  {
    id: "3",
    wo_number: "WO-23099-001", 
    title: "Material Delivery - Delano Hitch",
    project_name: "Delano Hitch",
    assigned_to: "Mathieu Blandin",
    status: "completed",
    priority: "low",
    progress: 100,
    created_date: "2024-01-10",
    due_date: "2024-01-25",
    location: "Newburgh, NY",
    estimated_hours: 16,
    actual_hours: 14,
    description: "Material delivery for Delano Hitch project",
  },
  {
    id: "4",
    wo_number: "WO-23108-001",
    title: "Quality Inspection - WTP Lewisboro",
    project_name: "WTP Lewisboro",
    assigned_to: "Timothy Hoey",
    status: "overdue",
    priority: "high",
    progress: 25,
    created_date: "2024-01-08",
    due_date: "2024-01-22",
    location: "South Salem, NY",
    estimated_hours: 24,
    actual_hours: 6,
    description: "Quality inspection for WTP Lewisboro project",
  },
]

const woStatuses = [
  { value: "all", label: "All Orders", count: workOrders.length },
  { value: "pending", label: "Pending", count: workOrders.filter((wo) => wo.status === "pending").length },
  { value: "in-progress", label: "In Progress", count: workOrders.filter((wo) => wo.status === "in-progress").length },
  { value: "completed", label: "Completed", count: workOrders.filter((wo) => wo.status === "completed").length },
  { value: "overdue", label: "Overdue", count: workOrders.filter((wo) => wo.status === "overdue").length },
]

function WorkOrderStats() {
  const totalOrders = workOrders.length
  const inProgressOrders = workOrders.filter((wo) => wo.status === "in-progress").length
  const overdueOrders = workOrders.filter((wo) => wo.status === "overdue").length
  const completedOrders = workOrders.filter((wo) => wo.status === "completed").length

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Work Orders</CardTitle>
          <ClipboardList className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalOrders}</div>
          <p className="text-xs text-muted-foreground">Across all projects</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">In Progress</CardTitle>
          <Play className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{inProgressOrders}</div>
          <p className="text-xs text-muted-foreground">Currently active</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Overdue</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-destructive">{overdueOrders}</div>
          <p className="text-xs text-muted-foreground">Need attention</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Completed</CardTitle>
          <CheckCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{completedOrders}</div>
          <p className="text-xs text-muted-foreground">This month</p>
        </CardContent>
      </Card>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const variants = {
    pending: "bg-secondary text-secondary-foreground",
    "in-progress": "bg-accent text-accent-foreground",
    completed: "bg-primary text-primary-foreground",
    overdue: "bg-destructive text-destructive-foreground",
  }

  return (
    <Badge className={variants[status as keyof typeof variants] || variants.pending}>
      {status.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
    </Badge>
  )
}

function PriorityBadge({ priority }: { priority: string }) {
  const variants = {
    high: "bg-destructive text-destructive-foreground",
    medium: "bg-accent text-accent-foreground",
    low: "bg-muted text-muted-foreground",
  }

  return (
    <Badge className={variants[priority as keyof typeof variants] || variants.medium}>
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </Badge>
  )
}

function WorkOrderTable({ orders }: { orders: typeof workOrders }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Work Order</TableHead>
            <TableHead>Project</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Progress</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead className="w-[70px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>
                <div>
                  <div className="font-medium">{order.title}</div>
                  <code className="text-xs bg-muted px-2 py-1 rounded">{order.wo_number}</code>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline">{order.project_name}</Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  {order.assigned_to}
                </div>
              </TableCell>
              <TableCell>
                <StatusBadge status={order.status} />
              </TableCell>
              <TableCell>
                <PriorityBadge priority={order.priority} />
              </TableCell>
              <TableCell>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{order.progress}%</span>
                    <span className="text-muted-foreground">
                      {order.actual_hours}h / {order.estimated_hours}h
                    </span>
                  </div>
                  <Progress value={order.progress} className="h-2" />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  {new Date(order.due_date).toLocaleDateString()}
                </div>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href={`/worker/work-orders/${order.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/work-orders/${order.id}/edit`}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Order
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete Order
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default function WorkOrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Work Orders</h1>
          <p className="text-muted-foreground">Manage and track work orders across all construction projects</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/projects">
              <MapPin className="mr-2 h-4 w-4" />
              View Projects
            </Link>
          </Button>
          <Button asChild>
            <Link href="/work-orders/new">
              <Plus className="mr-2 h-4 w-4" />
              Create Work Order
            </Link>
          </Button>
        </div>
      </div>

      <WorkOrderStats />

      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            {woStatuses.map((status) => (
              <TabsTrigger key={status.value} value={status.value}>
                {status.label} ({status.count})
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search work orders..." className="pl-8 w-[300px]" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Work Orders</CardTitle>
              <CardDescription>Complete list of all work orders across projects</CardDescription>
            </CardHeader>
            <CardContent>
              <WorkOrderTable orders={workOrders} />
            </CardContent>
          </Card>
        </TabsContent>

        {woStatuses.slice(1).map((status) => (
          <TabsContent key={status.value} value={status.value} className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>{status.label} Work Orders</CardTitle>
                <CardDescription>Work orders with {status.label.toLowerCase()} status</CardDescription>
              </CardHeader>
              <CardContent>
                <WorkOrderTable
                  orders={workOrders.filter((wo) => wo.status === status.value || status.value === "all")}
                />
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
