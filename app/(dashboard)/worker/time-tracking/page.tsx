import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Clock, Calendar, Plus } from "lucide-react"

const mockTimeEntries = [
  {
    id: 1,
    date: "2024-01-12",
    workOrder: "WO-001",
    workOrderTitle: "Install Electrical Wiring - Building A",
    hours: 8,
    notes: "Completed wiring for conference rooms",
    status: "approved",
  },
  {
    id: 2,
    date: "2024-01-11",
    workOrder: "WO-001",
    workOrderTitle: "Install Electrical Wiring - Building A",
    hours: 7.5,
    notes: "Started electrical rough-in",
    status: "pending",
  },
  {
    id: 3,
    date: "2024-01-10",
    workOrder: "WO-003",
    workOrderTitle: "HVAC Installation - Floor 2",
    hours: 6,
    notes: "Installed ductwork in east wing",
    status: "approved",
  },
]

const mockWorkOrders = [
  { id: "WO-001", title: "Install Electrical Wiring - Building A" },
  { id: "WO-002", title: "Plumbing Rough-in - Unit 204" },
  { id: "WO-003", title: "HVAC Installation - Floor 2" },
]

export default function TimeTrackingPage() {
  const totalHoursThisWeek = mockTimeEntries
    .filter((entry) => {
      const entryDate = new Date(entry.date)
      const today = new Date()
      const weekStart = new Date(today.setDate(today.getDate() - today.getDay()))
      return entryDate >= weekStart
    })
    .reduce((sum, entry) => sum + entry.hours, 0)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "rejected":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Time Tracking</h1>
        <p className="text-gray-600">Log your work hours and track time entries</p>
      </div>

      {/* Weekly Summary */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">{totalHoursThisWeek}</div>
              <div className="text-sm text-gray-600">Hours This Week</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Log New Time Entry */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Log Time Entry
          </CardTitle>
          <CardDescription>Record time spent on work orders</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" defaultValue="2024-01-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hours">Hours Worked</Label>
              <Input id="hours" type="number" step="0.5" placeholder="8.0" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="work-order">Work Order</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select work order" />
              </SelectTrigger>
              <SelectContent>
                {mockWorkOrders.map((wo) => (
                  <SelectItem key={wo.id} value={wo.id}>
                    {wo.id} - {wo.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Work Notes</Label>
            <Textarea id="notes" placeholder="Describe the work completed..." rows={3} />
          </div>

          <Button className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Log Time Entry
          </Button>
        </CardContent>
      </Card>

      {/* Recent Time Entries */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Time Entries</CardTitle>
          <CardDescription>Your logged work hours and status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockTimeEntries.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      {entry.date}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      {entry.hours}h
                    </div>
                    <Badge className={getStatusColor(entry.status)}>{entry.status}</Badge>
                  </div>
                  <div className="font-medium text-gray-900 mb-1">
                    {entry.workOrder} - {entry.workOrderTitle}
                  </div>
                  <div className="text-sm text-gray-600">{entry.notes}</div>
                </div>
                <Button variant="ghost" size="sm">
                  Edit
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
