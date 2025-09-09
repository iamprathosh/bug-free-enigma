"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, Package } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"

const categories = [
  "Masonry",
  "Steel",
  "Concrete",
  "Lumber",
  "Electrical",
  "Plumbing",
  "HVAC",
  "Roofing",
  "Insulation",
  "Drywall",
]

const unitsOfMeasure = [
  "pieces",
  "bags",
  "feet",
  "yards",
  "tons",
  "pounds",
  "gallons",
  "liters",
  "square feet",
  "cubic yards",
]

const locations = [
  "Warehouse A",
  "Warehouse B",
  "Yard A",
  "Yard B",
  "Lumber Yard",
  "Electrical Storage",
  "Tool Storage",
  "Office Storage",
]

export default function NewInventoryItemPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    unit_of_measure: "",
    current_stock: "",
    min_stock_level: "",
    max_stock_level: "",
    current_unit_cost: "",
    location: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const supabase = createClient()

      // Get current user
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("Not authenticated")

      // Get user's company_id from profile
      const { data: profile } = await supabase.from("profiles").select("company_id").eq("id", user.id).single()

      if (!profile?.company_id) throw new Error("No company associated with user")

      // Calculate initial values
      const currentStock = Number.parseFloat(formData.current_stock) || 0
      const unitCost = Number.parseFloat(formData.current_unit_cost) || 0
      const totalCost = currentStock * unitCost

      // Insert new inventory item
      const { error } = await supabase.from("inventory_items").insert({
        company_id: profile.company_id,
        name: formData.name,
        description: formData.description || null,
        category: formData.category,
        unit_of_measure: formData.unit_of_measure,
        current_stock: currentStock,
        min_stock_level: Number.parseFloat(formData.min_stock_level) || 0,
        max_stock_level: Number.parseFloat(formData.max_stock_level) || null,
        current_unit_cost: unitCost,
        moving_avg_unit_cost: unitCost, // Initial MAUC equals first unit cost
        total_cost: totalCost,
        location: formData.location || null,
      })

      if (error) throw error

      router.push("/inventory")
    } catch (error) {
      console.error("Error creating inventory item:", error)
      // Handle error (show toast, etc.)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/inventory">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Add New Inventory Item</h1>
          <p className="text-muted-foreground">Register a new material or supply item in your inventory</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Item Information
              </CardTitle>
              <CardDescription>Enter the basic details for the new inventory item</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Item Name *</Label>
                    <Input
                      id="name"
                      placeholder="e.g., Concrete Blocks - 8x8x16"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Optional description or specifications"
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="unit_of_measure">Unit of Measure *</Label>
                    <Select
                      value={formData.unit_of_measure}
                      onValueChange={(value) => handleInputChange("unit_of_measure", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select unit" />
                      </SelectTrigger>
                      <SelectContent>
                        {unitsOfMeasure.map((unit) => (
                          <SelectItem key={unit} value={unit}>
                            {unit}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="current_stock">Current Stock</Label>
                    <Input
                      id="current_stock"
                      type="number"
                      step="0.01"
                      placeholder="0"
                      value={formData.current_stock}
                      onChange={(e) => handleInputChange("current_stock", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="current_unit_cost">Unit Cost ($)</Label>
                    <Input
                      id="current_unit_cost"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.current_unit_cost}
                      onChange={(e) => handleInputChange("current_unit_cost", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="min_stock_level">Minimum Stock Level</Label>
                    <Input
                      id="min_stock_level"
                      type="number"
                      step="0.01"
                      placeholder="0"
                      value={formData.min_stock_level}
                      onChange={(e) => handleInputChange("min_stock_level", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max_stock_level">Maximum Stock Level</Label>
                    <Input
                      id="max_stock_level"
                      type="number"
                      step="0.01"
                      placeholder="Optional"
                      value={formData.max_stock_level}
                      onChange={(e) => handleInputChange("max_stock_level", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Storage Location</Label>
                    <Select value={formData.location} onValueChange={(value) => handleInputChange("location", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select location" />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((location) => (
                          <SelectItem key={location} value={location}>
                            {location}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button type="submit" disabled={isLoading}>
                    <Save className="mr-2 h-4 w-4" />
                    {isLoading ? "Creating..." : "Create Item"}
                  </Button>
                  <Button type="button" variant="outline" asChild>
                    <Link href="/inventory">Cancel</Link>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Stock Level Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-sm">Minimum Stock Level</h4>
                <p className="text-sm text-muted-foreground">
                  The lowest quantity before reordering is needed. You'll receive alerts when stock falls below this
                  level.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Maximum Stock Level</h4>
                <p className="text-sm text-muted-foreground">
                  The highest quantity you want to store. Helps prevent overstocking and storage issues.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-sm">Moving Average Cost</h4>
                <p className="text-sm text-muted-foreground">
                  Automatically calculated based on purchase history to provide accurate inventory valuation.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• Use descriptive names including size/specifications</p>
              <p>• Set realistic minimum levels based on usage patterns</p>
              <p>• Choose appropriate storage locations for easy tracking</p>
              <p>• Update unit costs regularly for accurate valuations</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
