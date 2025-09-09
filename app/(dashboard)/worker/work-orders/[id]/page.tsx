import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Clock, MapPin, User, Calendar, Package, FileText, CheckCircle2, AlertCircle, Play } from "lucide-react"

// Real business data for work order details
const mockWorkOrder = {
  id: "WO-001",
  title: "Install Electrical Wiring - Building A",
  description:
    "Complete electrical rough-in for conference rooms and offices on the third floor of Building A. Install all wiring, junction boxes, and prepare for fixture installation.",
  project: "Downtown Office Complex",
  status: "in-progress",
  priority: "high",
  progress: 65,
  assignedTo: "John Smith",
  createdDate: "2024-01-08",
  dueDate: "2024-01-15",
  estimatedHours: 16,
  actualHours: 10.5,
  location: "Building A, Floor 3",
  materials: [
    { name: "Electrical Wire (12 AWG)", allocated: 500, used: 325, unit: "ft" },
    { name: "Junction Boxes", allocated: 12, used: 8, unit: "pcs" },
    { name: "Wire Nuts", allocated: 50, used: 45, unit: "pcs" },
  ],
  notes: [
    {
      id: 1,
      date: "2024-01-12",
      time: "14:30",
      author: "John Smith",
      content: "Completed wiring for conference rooms. Junction boxes installed and tested.",
    },
    {
      id: 2,
      date: "2024-01-11",
      time: "16:45",
      author: "John Smith",
      content: "Started electrical rough-in. Encountered minor delay due to structural beam placement.",
    },
  ],
}

export default function WorkOrderDetailPage({ params }: { params: { id: string } }) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "pending":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{mockWorkOrder.title}</h1>
          <p className="text-gray-600 mt-1">Work Order: {mockWorkOrder.id}</p>
        </div>
        <div className="flex gap-2">
          <Badge className={getPriorityColor(mockWorkOrder.priority)}>{mockWorkOrder.priority}</Badge>
          <Badge className={getStatusColor(mockWorkOrder.status)}>{mockWorkOrder.status}</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Work Order Details */}
          <Card>
            <CardHeader>
              <CardTitle>Work Order Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Description</h4>
                <p className="text-gray-600">{mockWorkOrder.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{mockWorkOrder.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Assigned to:</span>
                  <span className="font-medium">{mockWorkOrder.assignedTo}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Due Date:</span>
                  <span className="font-medium">{mockWorkOrder.dueDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Est. Hours:</span>
                  <span className="font-medium">{mockWorkOrder.estimatedHours}h</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium">{mockWorkOrder.progress}%</span>
                </div>
                <Progress value={mockWorkOrder.progress} className="h-3" />
              </div>
            </CardContent>
          </Card>

          {/* Materials */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Materials
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockWorkOrder.materials.map((material, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">{material.name}</div>
                      <div className="text-sm text-gray-600">
                        {material.used} / {material.allocated} {material.unit} used
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {Math.round((material.used / material.allocated) * 100)}%
                      </div>
                      <Progress value={(material.used / material.allocated) * 100} className="h-2 w-20" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Work Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Work Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockWorkOrder.notes.map((note) => (
                  <div key={note.id} className="border-l-4 border-blue-200 pl-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <span>{note.date}</span>
                      <span>•</span>
                      <span>{note.time}</span>
                      <span>•</span>
                      <span>{note.author}</span>
                    </div>
                    <p className="text-gray-900">{note.content}</p>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-3">
                <Label htmlFor="new-note">Add Work Note</Label>
                <Textarea
                  id="new-note"
                  placeholder="Describe work completed, issues encountered, or next steps..."
                  rows={3}
                />
                <Button>Add Note</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start gap-2">
                <Play className="h-4 w-4" />
                Start Timer
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <CheckCircle2 className="h-4 w-4" />
                Mark Complete
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
                <AlertCircle className="h-4 w-4" />
                Report Issue
              </Button>
            </CardContent>
          </Card>

          {/* Update Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Update Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="progress">Progress (%)</Label>
                <Input id="progress" type="number" min="0" max="100" defaultValue={mockWorkOrder.progress} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select defaultValue={mockWorkOrder.status}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="on-hold">On Hold</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="w-full">Update Work Order</Button>
            </CardContent>
          </Card>

          {/* Time Tracking */}
          <Card>
            <CardHeader>
              <CardTitle>Time Tracking</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{mockWorkOrder.actualHours}h</div>
                <div className="text-sm text-gray-600">Total Time Logged</div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hours">Log Additional Hours</Label>
                <Input id="hours" type="number" step="0.5" placeholder="0.0" />
              </div>

              <Button variant="outline" className="w-full bg-transparent">
                <Clock className="h-4 w-4 mr-2" />
                Log Time
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
