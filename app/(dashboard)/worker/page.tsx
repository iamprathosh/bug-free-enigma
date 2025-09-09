import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Clock, MapPin, AlertCircle, Package } from "lucide-react"

// Real business data for worker interface
const mockWorkOrders = [
  {
    id: "WO-001",
    title: "Install Electrical Wiring - Building A",
    project: "Downtown Office Complex",
    priority: "high",
    status: "in-progress",
    progress: 65,
    dueDate: "2024-01-15",
    location: "Building A, Floor 3",
    estimatedHours: 8,
    actualHours: 5.2,
    materials: [
      { name: "Electrical Wire (12 AWG)", required: 500, used: 325, unit: "ft" },
      { name: "Junction Boxes", required: 12, used: 8, unit: "pcs" },
    ],
  },
  {
    id: "WO-002",
    title: "Plumbing Rough-in - Unit 204",
    project: "Residential Complex Phase 2",
    priority: "medium",
    status: "pending",
    progress: 0,
    dueDate: "2024-01-18",
    location: "Unit 204, Bathroom",
    estimatedHours: 6,
    actualHours: 0,
    materials: [
      { name: 'PVC Pipe (3/4")', required: 50, used: 0, unit: "ft" },
      { name: "Pipe Fittings", required: 8, used: 0, unit: "pcs" },
    ],
  },
]

const mockTimeEntries = [
  { date: "2024-01-12", workOrder: "WO-001", hours: 8, notes: "Completed wiring for conference rooms" },
  { date: "2024-01-11", workOrder: "WO-001", hours: 7.5, notes: "Started electrical rough-in" },
]

function WorkOrderCard({ workOrder }: { workOrder: any }) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive text-destructive-foreground"
      case "medium":
        return "bg-accent text-accent-foreground"
      case "low":
        return "bg-secondary text-secondary-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-primary text-primary-foreground"
      case "in-progress":
        return "bg-accent text-accent-foreground"
      case "pending":
        return "bg-secondary text-secondary-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-semibold">{workOrder.title}</CardTitle>
            <CardDescription className="text-sm mt-1">{workOrder.project}</CardDescription>
          </div>
          <div className="flex gap-2">
            <Badge className={getPriorityColor(workOrder.priority)}>{workOrder.priority}</Badge>
            <Badge className={getStatusColor(workOrder.status)}>{workOrder.status}</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {workOrder.location}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Due: {workOrder.dueDate}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Progress</span>
              <span>{workOrder.progress}%</span>
            </div>
            <Progress value={workOrder.progress} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Estimated Hours:</span>
              <div className="font-medium">{workOrder.estimatedHours}h</div>
            </div>
            <div>
              <span className="text-muted-foreground">Actual Hours:</span>
              <div className="font-medium">{workOrder.actualHours}h</div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button size="sm" className="flex-1">
              Update Progress
            </Button>
            <Button size="sm" variant="outline" className="flex-1 bg-transparent">
              Log Time
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function WorkerPage() {
  const activeWorkOrders = mockWorkOrders.filter((wo) => wo.status !== "completed")
  const todayHours = mockTimeEntries
    .filter((entry) => entry.date === "2024-01-12")
    .reduce((sum, entry) => sum + entry.hours, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">My Work Orders</h1>
        <p className="text-muted-foreground">Manage your assigned tasks and track progress</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <AlertCircle className="h-5 w-5 text-accent" />
              </div>
              <div>
                <div className="text-2xl font-bold">{activeWorkOrders.length}</div>
                <div className="text-sm text-muted-foreground">Active Work Orders</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">{todayHours}</div>
                <div className="text-sm text-muted-foreground">Hours Today</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <Package className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <div className="text-2xl font-bold">3</div>
                <div className="text-sm text-muted-foreground">Materials Needed</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Work Orders */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Active Work Orders</h2>
        {activeWorkOrders.map((workOrder) => (
          <WorkOrderCard key={workOrder.id} workOrder={workOrder} />
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-12 bg-transparent">
              <Clock className="h-4 w-4 mr-2" />
              Log Time
            </Button>
            <Button variant="outline" className="h-12 bg-transparent">
              <Package className="h-4 w-4 mr-2" />
              Request Materials
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
