import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Package,
  Plus,
  Search,
  Filter,
  AlertTriangle,
  TrendingUp,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

// Mock data - will be replaced with real Supabase queries
const inventoryItems = [
  {
    id: "LUM 001",
    name: "CDX Plywood 1/2 in",
    category: "Lumber",
    description: "CDX Plywood 1/2 in - Lumber",
    unit_of_measure: "Sheet",
    vendor_id: "1033",
    vendor_name: "Nyack Lumber, Inc",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "LUM 002",
    name: "CDX Plywood 5/8 in",
    category: "Lumber",
    description: "CDX Plywood 5/8 in - Lumber",
    unit_of_measure: "Sheet",
    vendor_id: "1033",
    vendor_name: "Nyack Lumber, Inc",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "LUM 003",
    name: "2x4 – 16 Ft",
    category: "Lumber",
    description: "2x4 – 16 Ft - Lumber",
    unit_of_measure: "Each",
    vendor_id: "1033",
    vendor_name: "Nyack Lumber, Inc",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "LUM 004",
    name: "2x6 – 16 Ft",
    category: "Lumber",
    description: "2x6 – 16 Ft - Lumber",
    unit_of_measure: "Each",
    vendor_id: "1033",
    vendor_name: "Nyack Lumber, Inc",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "LUM 005",
    name: "2x12 – 16 Ft",
    category: "Lumber",
    description: "2x12 – 16 Ft - Lumber",
    unit_of_measure: "Each",
    vendor_id: "1033",
    vendor_name: "Nyack Lumber, Inc",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 001",
    name: "Rebar Chair 3 in",
    category: "Reinforcement",
    description: "Rebar Chair 3 in - Reinforcement",
    unit_of_measure: "Pallet",
    vendor_id: "1011",
    vendor_name: "Grade Industrial Supply",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 002",
    name: "Rebar Chair 4 in",
    category: "Reinforcement",
    description: "Rebar Chair 4 in - Reinforcement",
    unit_of_measure: "Pallet",
    vendor_id: "1011",
    vendor_name: "Grade Industrial Supply",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 003",
    name: "Wire Mesh 4x4",
    category: "Reinforcement",
    description: "Wire Mesh 4x4 - Reinforcement",
    unit_of_measure: "Sheet",
    vendor_id: "1011",
    vendor_name: "Grade Industrial Supply",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 004",
    name: "Wire Mesh 6x6",
    category: "Reinforcement",
    description: "Wire Mesh 6x6 - Reinforcement",
    unit_of_measure: "Sheet",
    vendor_id: "1011",
    vendor_name: "Grade Industrial Supply",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 005",
    name: "#3 Rebar - 20 ft",
    category: "Reinforcement",
    description: "#3 Rebar - 20 ft - Reinforcement",
    unit_of_measure: "Each",
    vendor_id: "1011",
    vendor_name: "Grade Industrial Supply",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 006",
    name: "#4 Rebar - 20 ft",
    category: "Reinforcement",
    description: "#4 Rebar - 20 ft - Reinforcement",
    unit_of_measure: "Each",
    vendor_id: "1011",
    vendor_name: "Grade Industrial Supply",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 007",
    name: "#5 Rebar - 20 ft",
    category: "Reinforcement",
    description: "#5 Rebar - 20 ft - Reinforcement",
    unit_of_measure: "Each",
    vendor_id: "1011",
    vendor_name: "Grade Industrial Supply",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 008",
    name: "#6 Rebar - 20 ft",
    category: "Reinforcement",
    description: "#6 Rebar - 20 ft - Reinforcement",
    unit_of_measure: "Each",
    vendor_id: "1011",
    vendor_name: "Grade Industrial Supply",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 009",
    name: "#7 Rebar - 20 ft",
    category: "Reinforcement",
    description: "#7 Rebar - 20 ft - Reinforcement",
    unit_of_measure: "Each",
    vendor_id: "1011",
    vendor_name: "Grade Industrial Supply",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 010",
    name: "#8 Rebar - 20 ft",
    category: "Reinforcement",
    description: "#8 Rebar - 20 ft - Reinforcement",
    unit_of_measure: "Each",
    vendor_id: "1011",
    vendor_name: "Grade Industrial Supply",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 011",
    name: "Coil Tie Wire 16 Gauge",
    category: "Reinforcement",
    description: "Coil Tie Wire 16 Gauge - Reinforcement",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 012",
    name: "Loop Ties",
    category: "Reinforcement",
    description: "Loop Ties - Reinforcement",
    unit_of_measure: "Bag",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "REI 013",
    name: "MAX Tie Wire TW1061T",
    category: "Reinforcement",
    description: "MAX Tie Wire TW1061T - Reinforcement",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "CBA 001",
    name: "Concrete Cutting Blade",
    category: "Cutting Blades & Acc.",
    description: "Concrete Cutting Blade - Cutting Blades & Acc.",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "CBA 002",
    name: "Demo Saw Blade 14 in - 20 mm",
    category: "Cutting Blades & Acc.",
    description: "Demo Saw Blade 14 in - 20 mm - Cutting Blades & Acc.",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "CBA 003",
    name: "Circular Saw Blade 7 1/4 in",
    category: "Cutting Blades & Acc.",
    description: "Circular Saw Blade 7 1/4 in - Cutting Blades & Acc.",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "DRI 001",
    name: "SDS Plus Drill Bit 3/16 in - Concrete",
    category: "Drill Bits",
    description: "SDS Plus Drill Bit 3/16 in - Concrete - Drill Bits",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "DRI 002",
    name: "SDS Plus Drill Bit 5/16 in - Concrete",
    category: "Drill Bits",
    description: "SDS Plus Drill Bit 5/16 in - Concrete - Drill Bits",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "GEN 001",
    name: "String Line",
    category: "General Items",
    description: "String Line - General Items",
    unit_of_measure: "Roll",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "GEN 002",
    name: "9 in Roller",
    category: "General Items",
    description: "9 in Roller - General Items",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "GEN 003",
    name: "Sponge",
    category: "General Items",
    description: "Sponge - General Items",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "GEN 004",
    name: "Vapor Barrier",
    category: "General Items",
    description: "Vapor Barrier - General Items",
    unit_of_measure: "Roll",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "GEN 005",
    name: "Stego Tape",
    category: "General Items",
    description: "Stego Tape - General Items",
    unit_of_measure: "Roll",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "GEN 006",
    name: "Garbage Bag",
    category: "General Items",
    description: "Garbage Bag - General Items",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "GEN 007",
    name: "Water",
    category: "General Items",
    description: "Water - General Items",
    unit_of_measure: "Case",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "GEN 008",
    name: "String Line Chalk",
    category: "General Items",
    description: "String Line Chalk - General Items",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "SAF 001",
    name: "Safety Mask",
    category: "Safety Equipment & PPE",
    description: "Safety Mask - Safety Equipment & PPE",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "SAF 002",
    name: "Safety Glass",
    category: "Safety Equipment & PPE",
    description: "Safety Glass - Safety Equipment & PPE",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "SAF 003",
    name: "Rebar Caps",
    category: "Safety Equipment & PPE",
    description: "Rebar Caps - Safety Equipment & PPE",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "SAF 004",
    name: "Eye Wash Solution",
    category: "Safety Equipment & PPE",
    description: "Eye Wash Solution - Safety Equipment & PPE",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "SAF 005",
    name: "Gloves",
    category: "Safety Equipment & PPE",
    description: "Gloves - Safety Equipment & PPE",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "SAF 006",
    name: "Safety Vest",
    category: "Safety Equipment & PPE",
    description: "Safety Vest - Safety Equipment & PPE",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "EPO 001",
    name: "Hilti HY200 Anchoring Epoxy",
    category: "Epoxy",
    description: "Hilti HY200 Anchoring Epoxy - Epoxy",
    unit_of_measure: "Each",
    vendor_id: "1000",
    vendor_name: "Internal Order",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "EPO 002",
    name: "Dewalt Anchoring Epoxy",
    category: "Epoxy",
    description: "Dewalt Anchoring Epoxy - Epoxy",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "EQU 001",
    name: "Echo 2-Stroke Oil",
    category: "Equipment Maintenance",
    description: "Echo 2-Stroke Oil - Equipment Maintenance",
    unit_of_measure: "Each",
    vendor_id: "1000",
    vendor_name: "Internal Order",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "EQU 002",
    name: "Husqvarna 2-Stroke Oil",
    category: "Equipment Maintenance",
    description: "Husqvarna 2-Stroke Oil - Equipment Maintenance",
    unit_of_measure: "Each",
    vendor_id: "1000",
    vendor_name: "Internal Order",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "EQU 003",
    name: "Stihl Demo Saw Filter",
    category: "Equipment Maintenance",
    description: "Stihl Demo Saw Filter - Equipment Maintenance",
    unit_of_measure: "Each",
    vendor_id: "1000",
    vendor_name: "Internal Order",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "EQU 004",
    name: "Husqvarna Demo Saw Filter",
    category: "Equipment Maintenance",
    description: "Husqvarna Demo Saw Filter - Equipment Maintenance",
    unit_of_measure: "Each",
    vendor_id: "1000",
    vendor_name: "Internal Order",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "EQU 005",
    name: "Spark Plug",
    category: "Equipment Maintenance",
    description: "Spark Plug - Equipment Maintenance",
    unit_of_measure: "Each",
    vendor_id: "1000",
    vendor_name: "Internal Order",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "EQU 006",
    name: "WD-40",
    category: "Equipment Maintenance",
    description: "WD-40 - Equipment Maintenance",
    unit_of_measure: "Each",
    vendor_id: "1000",
    vendor_name: "Internal Order",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "EQU 007",
    name: "PB Blaster Penetrating Oil",
    category: "Equipment Maintenance",
    description: "PB Blaster Penetrating Oil - Equipment Maintenance",
    unit_of_measure: "Each",
    vendor_id: "1000",
    vendor_name: "Internal Order",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "EQU 008",
    name: "White Lithium Grease",
    category: "Equipment Maintenance",
    description: "White Lithium Grease - Equipment Maintenance",
    unit_of_measure: "Each",
    vendor_id: "1000",
    vendor_name: "Internal Order",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "EQU 009",
    name: "Ridgid Vacuum Filters",
    category: "Equipment Maintenance",
    description: "Ridgid Vacuum Filters - Equipment Maintenance",
    unit_of_measure: "Each",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "FAS 001",
    name: "Concrete Nails",
    category: "Fasterners",
    description: "Concrete Nails - Fasterners",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "FAS 002",
    name: "16D Duplex Nail",
    category: "Fasterners",
    description: "16D Duplex Nail - Fasterners",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "FAS 003",
    name: "16D Common Nail",
    category: "Fasterners",
    description: "16D Common Nail - Fasterners",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "FAS 004",
    name: "8D Common Nail",
    category: "Fasterners",
    description: "8D Common Nail - Fasterners",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
  {
    id: "FAS 005",
    name: "Milwaukee Nail Gun Duplex Nails",
    category: "Fasterners",
    description: "Milwaukee Nail Gun Duplex Nails - Fasterners",
    unit_of_measure: "Box",
    vendor_id: "1021",
    vendor_name: "White Cap",
    current_stock: 0,
    min_stock_level: 10,
    max_stock_level: 100,
    current_unit_cost: 0.0,
    moving_avg_unit_cost: 0.0,
    total_cost: 0.0,
    location: "Warehouse A",
    is_active: true,
    last_updated: "2024-01-15T10:30:00Z",
  },
];


const categories = ["All", "Lumber", "Reinforcement", "Cutting Blades & Acc.", "Drill Bits", "General Items", "Safety Equipment & PPE", "Epoxy", "Equipment Maintenance", "Fasterners"]

function InventoryStats() {
  const totalValue = inventoryItems.reduce((sum, item) => sum + item.total_cost, 0)
  const totalItems = inventoryItems.length
  const lowStockItems = inventoryItems.filter((item) => item.current_stock <= item.min_stock_level).length
  const activeItems = inventoryItems.filter((item) => item.is_active).length

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Inventory Value</CardTitle>
          <Package className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">Across all categories</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Items</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activeItems}</div>
          <p className="text-xs text-muted-foreground">Items in inventory</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-destructive">{lowStockItems}</div>
          <p className="text-xs text-muted-foreground">Items need reordering</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Categories</CardTitle>
          <Filter className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{categories.length - 1}</div>
          <p className="text-xs text-muted-foreground">Material categories</p>
        </CardContent>
      </Card>
    </div>
  )
}

function InventoryTable({ items }: { items: typeof inventoryItems }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Item Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Stock Level</TableHead>
            <TableHead>Unit Cost</TableHead>
            <TableHead>Total Value</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[70px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => {
            const isLowStock = item.current_stock <= item.min_stock_level
            const stockPercentage = (item.current_stock / item.max_stock_level) * 100

            return (
              <TableRow key={item.id}>
                <TableCell className="font-medium">
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-muted-foreground">{item.unit_of_measure}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{item.category}</Badge>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{item.current_stock}</span>
                      {isLowStock && <AlertTriangle className="h-4 w-4 text-destructive" />}
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all ${
                          stockPercentage < 20 ? "bg-destructive" : stockPercentage < 50 ? "bg-accent" : "bg-primary"
                        }`}
                        style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Min: {item.min_stock_level} | Max: {item.max_stock_level}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">${item.current_unit_cost.toFixed(2)}</div>
                    <div className="text-sm text-muted-foreground">Avg: ${item.moving_avg_unit_cost.toFixed(2)}</div>
                  </div>
                </TableCell>
                <TableCell className="font-medium">${item.total_cost.toFixed(2)}</TableCell>
                <TableCell>{item.location}</TableCell>
                <TableCell>
                  <Badge variant={isLowStock ? "destructive" : "default"}>
                    {isLowStock ? "Low Stock" : "In Stock"}
                  </Badge>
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
                        <Link href={`/inventory/${item.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/inventory/${item.id}/edit`}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Item
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/inventory/${item.id}/transaction`}>
                          <Package className="mr-2 h-4 w-4" />
                          Add Transaction
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Item
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

export default function InventoryPage() {
  const lowStockItems = inventoryItems.filter((item) => item.current_stock <= item.min_stock_level)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
          <p className="text-muted-foreground">Track and manage your construction materials and supplies</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/inventory/transactions">
              <TrendingUp className="mr-2 h-4 w-4" />
              View Transactions
            </Link>
          </Button>
          <Button asChild>
            <Link href="/inventory/new">
              <Plus className="mr-2 h-4 w-4" />
              Add Item
            </Link>
          </Button>
        </div>
      </div>

      <InventoryStats />

      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">All Items</TabsTrigger>
            <TabsTrigger value="low-stock">Low Stock ({lowStockItems.length})</TabsTrigger>
            <TabsTrigger value="categories">By Category</TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search inventory..." className="pl-8 w-[300px]" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Inventory Items</CardTitle>
              <CardDescription>Complete list of all materials and supplies in your inventory</CardDescription>
            </CardHeader>
            <CardContent>
              <InventoryTable items={inventoryItems} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="low-stock" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Low Stock Items</CardTitle>
              <CardDescription>Items that have reached or fallen below minimum stock levels</CardDescription>
            </CardHeader>
            <CardContent>
              <InventoryTable items={lowStockItems} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.slice(1).map((category) => {
              const categoryItems = inventoryItems.filter((item) => item.category === category)
              const categoryValue = categoryItems.reduce((sum, item) => sum + item.total_cost, 0)

              return (
                <Card key={category}>
                  <CardHeader>
                    <CardTitle className="text-lg">{category}</CardTitle>
                    <CardDescription>
                      {categoryItems.length} items • ${categoryValue.toLocaleString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {categoryItems.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-sm">
                          <span className="truncate">{item.name}</span>
                          <span className="font-medium">{item.current_stock}</span>
                        </div>
                      ))}
                      {categoryItems.length > 3 && (
                        <div className="text-sm text-muted-foreground">+{categoryItems.length - 3} more items</div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
