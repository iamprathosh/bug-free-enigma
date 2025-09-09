import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Package, AlertTriangle, Plus, Minus } from "lucide-react"

const mockMaterialUsage = [
  {
    id: 1,
    workOrder: "WO-001",
    workOrderTitle: "Install Electrical Wiring - Building A",
    materials: [
      {
        id: "MAT-001",
        name: "Electrical Wire (12 AWG)",
        allocated: 500,
        used: 325,
        remaining: 175,
        unit: "ft",
        status: "sufficient",
      },
      {
        id: "MAT-002",
        name: "Junction Boxes",
        allocated: 12,
        used: 8,
        remaining: 4,
        unit: "pcs",
        status: "sufficient",
      },
      {
        id: "MAT-003",
        name: "Wire Nuts",
        allocated: 50,
        used: 45,
        remaining: 5,
        unit: "pcs",
        status: "low",
      },
    ],
  },
  {
    id: 2,
    workOrder: "WO-002",
    workOrderTitle: "Plumbing Rough-in - Unit 204",
    materials: [
      {
        id: "MAT-004",
        name: 'PVC Pipe (3/4")',
        allocated: 50,
        used: 0,
        remaining: 50,
        unit: "ft",
        status: "sufficient",
      },
      {
        id: "MAT-005",
        name: "Pipe Fittings",
        allocated: 8,
        used: 0,
        remaining: 8,
        unit: "pcs",
        status: "sufficient",
      },
    ],
  },
]

const mockAvailableMaterials = [
  { id: "MAT-006", name: 'Electrical Conduit (1/2")', stock: 200, unit: "ft" },
  { id: "MAT-007", name: "Outlet Boxes", stock: 25, unit: "pcs" },
  { id: "MAT-008", name: 'Copper Pipe (1/2")', stock: 150, unit: "ft" },
]

function MaterialCard({ workOrder }: { workOrder: any }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "sufficient":
        return "bg-green-100 text-green-800 border-green-200"
      case "low":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-lg">{workOrder.workOrderTitle}</CardTitle>
        <CardDescription>Work Order: {workOrder.workOrder}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {workOrder.materials.map((material: any) => (
            <div key={material.id} className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h4 className="font-medium text-gray-900">{material.name}</h4>
                  <p className="text-sm text-gray-600">
                    {material.used} / {material.allocated} {material.unit} used
                  </p>
                </div>
                <Badge className={getStatusColor(material.status)}>{material.status}</Badge>
              </div>

              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>Usage Progress</span>
                  <span>{Math.round((material.used / material.allocated) * 100)}%</span>
                </div>
                <Progress value={(material.used / material.allocated) * 100} className="h-2" />
              </div>

              <div className="flex items-center gap-2">
                <Label htmlFor={`usage-${material.id}`} className="text-sm">
                  Log Usage:
                </Label>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" className="h-8 w-8 p-0 bg-transparent">
                    <Minus className="h-3 w-3" />
                  </Button>
                  <Input id={`usage-${material.id}`} type="number" className="w-20 h-8 text-center" placeholder="0" />
                  <Button size="sm" variant="outline" className="h-8 w-8 p-0 bg-transparent">
                    <Plus className="h-3 w-3" />
                  </Button>
                  <span className="text-sm text-gray-600">{material.unit}</span>
                  <Button size="sm">Update</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default function MaterialsPage() {
  const lowStockMaterials = mockMaterialUsage
    .flatMap((wo) => wo.materials)
    .filter((material) => material.status === "low" || material.status === "critical")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Material Usage</h1>
        <p className="text-gray-600">Track and log material consumption for your work orders</p>
      </div>

      {/* Material Alerts */}
      {lowStockMaterials.length > 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-800">
              <AlertTriangle className="h-5 w-5" />
              Material Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lowStockMaterials.map((material) => (
                <div key={material.id} className="flex items-center justify-between text-sm">
                  <span className="font-medium">{material.name}</span>
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                    {material.remaining} {material.unit} remaining
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Material Usage by Work Order */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Active Work Orders</h2>
        {mockMaterialUsage.map((workOrder) => (
          <MaterialCard key={workOrder.id} workOrder={workOrder} />
        ))}
      </div>

      {/* Request Additional Materials */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Request Additional Materials
          </CardTitle>
          <CardDescription>Request materials from inventory for your work orders</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="work-order">Work Order</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select work order" />
                </SelectTrigger>
                <SelectContent>
                  {mockMaterialUsage.map((wo) => (
                    <SelectItem key={wo.workOrder} value={wo.workOrder}>
                      {wo.workOrder} - {wo.workOrderTitle}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="material">Material</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select material" />
                </SelectTrigger>
                <SelectContent>
                  {mockAvailableMaterials.map((material) => (
                    <SelectItem key={material.id} value={material.id}>
                      {material.name} ({material.stock} {material.unit} available)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity Needed</Label>
              <Input id="quantity" type="number" placeholder="Enter quantity" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Submit Material Request
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
