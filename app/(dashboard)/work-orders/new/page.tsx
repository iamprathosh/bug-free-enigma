"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, ArrowLeft, X } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { useRouter } from "next/navigation"

// Mock data
const projects = [
  { id: "1", name: "Downtown Office Complex" },
  { id: "2", name: "Residential Complex" },
  { id: "3", name: "Shopping Center" },
  { id: "4", name: "Warehouse Facility" },
]

const teamMembers = [
  { id: "1", name: "John Smith", role: "Electrician" },
  { id: "2", name: "Mike Johnson", role: "Plumber" },
  { id: "3", name: "Sarah Davis", role: "HVAC Technician" },
  { id: "4", name: "Tom Wilson", role: "General Contractor" },
]

const materialsList = [
  "Electrical Wire (12 AWG)",
  'PVC Pipe (3/4")',
  "Concrete Blocks",
  "Steel Rebar",
  "Junction Boxes",
  "Pipe Fittings",
  "Lumber 2x4",
  "Cement Bags",
]

export default function NewWorkOrderPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    project_id: "",
    assigned_to: "",
    priority: "",
    estimated_hours: "",
    location: "",
  })
  const [dueDate, setDueDate] = useState<Date>()
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addMaterial = (material: string) => {
    if (!selectedMaterials.includes(material)) {
      setSelectedMaterials((prev) => [...prev, material])
    }
  }

  const removeMaterial = (material: string) => {
    setSelectedMaterials((prev) => prev.filter((m) => m !== material))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("Work Order Data:", {
      ...formData,
      due_date: dueDate,
      materials: selectedMaterials,
    })

    setIsLoading(false)
    router.push("/work-orders")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/work-orders">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create Work Order</h1>
          <p className="text-muted-foreground">Create a new work order and assign it to team members</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Work Order Details</CardTitle>
                <CardDescription>Basic information about the work order</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Work Order Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Install Electrical Wiring - Building A"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Detailed description of the work to be performed..."
                    rows={4}
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    required
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="project">Project</Label>
                    <Select
                      value={formData.project_id}
                      onValueChange={(value) => handleInputChange("project_id", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select project" />
                      </SelectTrigger>
                      <SelectContent>
                        {projects.map((project) => (
                          <SelectItem key={project.id} value={project.id}>
                            {project.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="e.g., Building A, Floor 3"
                      value={formData.location}
                      onChange={(e) => handleInputChange("location", e.target.value)}
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Assignment & Schedule</CardTitle>
                <CardDescription>Assign team members and set timeline</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="assigned_to">Assign To</Label>
                    <Select
                      value={formData.assigned_to}
                      onValueChange={(value) => handleInputChange("assigned_to", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select team member" />
                      </SelectTrigger>
                      <SelectContent>
                        {teamMembers.map((member) => (
                          <SelectItem key={member.id} value={member.id}>
                            {member.name} - {member.role}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={formData.priority} onValueChange={(value) => handleInputChange("priority", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="estimated_hours">Estimated Hours</Label>
                    <Input
                      id="estimated_hours"
                      type="number"
                      placeholder="24"
                      value={formData.estimated_hours}
                      onChange={(e) => handleInputChange("estimated_hours", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Due Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !dueDate && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {dueDate ? format(dueDate, "PPP") : "Select due date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar mode="single" selected={dueDate} onSelect={setDueDate} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Required Materials</CardTitle>
                <CardDescription>Select materials needed for this work order</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select onValueChange={addMaterial}>
                  <SelectTrigger>
                    <SelectValue placeholder="Add material" />
                  </SelectTrigger>
                  <SelectContent>
                    {materialsList
                      .filter((material) => !selectedMaterials.includes(material))
                      .map((material) => (
                        <SelectItem key={material} value={material}>
                          {material}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>

                <div className="space-y-2">
                  {selectedMaterials.map((material) => (
                    <div key={material} className="flex items-center justify-between p-2 border rounded">
                      <span className="text-sm">{material}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeMaterial(material)}
                        className="h-6 w-6 p-0"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                  {selectedMaterials.length === 0 && (
                    <p className="text-sm text-muted-foreground">No materials selected</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <span className="text-muted-foreground">Project:</span>
                  <div className="font-medium">
                    {formData.project_id ? projects.find((p) => p.id === formData.project_id)?.name : "Not selected"}
                  </div>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Assigned to:</span>
                  <div className="font-medium">
                    {formData.assigned_to
                      ? teamMembers.find((m) => m.id === formData.assigned_to)?.name
                      : "Not assigned"}
                  </div>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Priority:</span>
                  <div className="font-medium">
                    {formData.priority ? (
                      <Badge
                        className={
                          formData.priority === "high"
                            ? "bg-red-100 text-red-800"
                            : formData.priority === "medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                        }
                      >
                        {formData.priority.charAt(0).toUpperCase() + formData.priority.slice(1)}
                      </Badge>
                    ) : (
                      "Not set"
                    )}
                  </div>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Materials:</span>
                  <div className="font-medium">{selectedMaterials.length} items</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Creating..." : "Create Work Order"}
          </Button>
          <Button type="button" variant="outline" asChild>
            <Link href="/work-orders">Cancel</Link>
          </Button>
        </div>
      </form>
    </div>
  )
}
