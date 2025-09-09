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
  Calendar,
  DollarSign,
  Truck,
  MoreHorizontal,
  Edit,
  Eye,
  Trash2,
  CheckCircle,
  Clock,
  AlertTriangle,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

// Real purchase orders based on actual vendors
const purchaseOrders = [
  {
    id: "1",
    po_number: "PO-1000-001",
    vendor_name: "Internal Order",
    vendor_id: "1000",
    order_date: "2024-01-15",
    delivery_date: "2024-01-25",
    status: "approved",
    total_amount: 15000.00,
    items_count: 5,
    notes: "Construction materials order from Internal Order",
  },
  {
    id: "2",
    po_number: "PO-1001-001",
    vendor_name: "Arman Supply Inc.",
    vendor_id: "1001",
    order_date: "2024-01-18",
    delivery_date: "2024-01-28",
    status: "pending",
    total_amount: 8500.00,
    items_count: 3,
    notes: "Materials procurement from Arman Supply Inc.",
  },
  {
    id: "3",
    po_number: "PO-1002-001",
    vendor_name: "Azores Concrete Pumping LLC",
    vendor_id: "1002",
    order_date: "2024-01-20",
    delivery_date: "2024-01-30",
    status: "delivered",
    total_amount: 22000.00,
    items_count: 8,
    notes: "Bulk order from Azores Concrete Pumping LLC",
  },
]

const poStatuses = [
  { value: "all", label: "All Orders", count: purchaseOrders.length },
  { value: "draft", label: "Draft", count: purchaseOrders.filter((po) => po.status === "draft").length },
  { value: "pending", label: "Pending", count: purchaseOrders.filter((po) => po.status === "pending").length },
  { value: "approved", label: "Approved", count: purchaseOrders.filter((po) => po.status === "approved").length },
  { value: "delivered", label: "Delivered", count: purchaseOrders.filter((po) => po.status === "delivered").length },
  { value: "overdue", label: "Overdue", count: purchaseOrders.filter((po) => po.status === "overdue").length },
]

function PurchaseOrderStats() {
  const totalValue = purchaseOrders.reduce((sum, po) => sum + po.total_amount, 0)
  const pendingOrders = purchaseOrders.filter((po) => po.status === "pending" || po.status === "approved").length
  const overdueOrders = purchaseOrders.filter((po) => po.status === "overdue").length
  const avgOrderValue = totalValue / purchaseOrders.length

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Value</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">All purchase orders</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{pendingOrders}</div>
          <p className="text-xs text-muted-foreground">Awaiting delivery</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Overdue Orders</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-destructive">{overdueOrders}</div>
          <p className="text-xs text-muted-foreground">Need attention</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
          <Package className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${avgOrderValue.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">Per purchase order</p>
        </CardContent>
      </Card>
    </div>
  )
}

function StatusIcon({ status }: { status: string }) {
  switch (status) {
    case "delivered":
      return <CheckCircle className="h-4 w-4 text-primary" />
    case "approved":
      return <Clock className="h-4 w-4 text-accent" />
    case "pending":
      return <Clock className="h-4 w-4 text-secondary" />
    case "overdue":
      return <AlertTriangle className="h-4 w-4 text-destructive" />
    default:
      return <Package className="h-4 w-4 text-muted-foreground" />
  }
}

function StatusBadge({ status }: { status: string }) {
  const variants = {
    draft: "outline",
    pending: "secondary",
    approved: "default",
    delivered: "default",
    overdue: "destructive",
  } as const

  const colors = {
    draft: "bg-muted text-muted-foreground",
    pending: "bg-secondary text-secondary-foreground",
    approved: "bg-accent text-accent-foreground",
    delivered: "bg-primary text-primary-foreground",
    overdue: "bg-destructive text-destructive-foreground",
  }

  return (
    <Badge className={colors[status as keyof typeof colors] || colors.draft}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  )
}

function PurchaseOrderTable({ orders }: { orders: typeof purchaseOrders }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>PO Number</TableHead>
            <TableHead>Vendor</TableHead>
            <TableHead>Project</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Order Date</TableHead>
            <TableHead>Expected Delivery</TableHead>
            <TableHead>Total Amount</TableHead>
            <TableHead>Items</TableHead>
            <TableHead className="w-[70px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <StatusIcon status={order.status} />
                  <code className="text-sm bg-muted px-2 py-1 rounded">{order.po_number}</code>
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{order.vendor_name}</div>
                  <div className="text-sm text-muted-foreground">by {order.created_by}</div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="outline">{order.project_name}</Badge>
              </TableCell>
              <TableCell>
                <StatusBadge status={order.status} />
              </TableCell>
              <TableCell>{new Date(order.order_date).toLocaleDateString()}</TableCell>
              <TableCell>
                <div>
                  <div>{new Date(order.expected_delivery_date).toLocaleDateString()}</div>
                  {order.status === "overdue" && (
                    <div className="text-xs text-destructive">
                      {Math.ceil(
                        (new Date().getTime() - new Date(order.expected_delivery_date).getTime()) /
                          (1000 * 60 * 60 * 24),
                      )}{" "}
                      days overdue
                    </div>
                  )}
                </div>
              </TableCell>
              <TableCell className="font-medium">${order.total_amount.toLocaleString()}</TableCell>
              <TableCell>{order.items_count} items</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href={`/purchase-orders/${order.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/purchase-orders/${order.id}/edit`}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Order
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Cancel Order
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

export default function PurchaseOrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Purchase Orders</h1>
          <p className="text-muted-foreground">Manage purchase orders and track deliveries from vendors</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/vendors">
              <Truck className="mr-2 h-4 w-4" />
              Manage Vendors
            </Link>
          </Button>
          <Button asChild>
            <Link href="/purchase-orders/new">
              <Plus className="mr-2 h-4 w-4" />
              Create PO
            </Link>
          </Button>
        </div>
      </div>

      <PurchaseOrderStats />

      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            {poStatuses.map((status) => (
              <TabsTrigger key={status.value} value={status.value}>
                {status.label} ({status.count})
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search purchase orders..." className="pl-8 w-[300px]" />
            </div>
            <Button variant="outline" size="icon">
              <Calendar className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Purchase Orders</CardTitle>
              <CardDescription>Complete list of all purchase orders across all projects</CardDescription>
            </CardHeader>
            <CardContent>
              <PurchaseOrderTable orders={purchaseOrders} />
            </CardContent>
          </Card>
        </TabsContent>

        {poStatuses.slice(1).map((status) => (
          <TabsContent key={status.value} value={status.value} className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>{status.label} Purchase Orders</CardTitle>
                <CardDescription>Purchase orders with {status.label.toLowerCase()} status</CardDescription>
              </CardHeader>
              <CardContent>
                <PurchaseOrderTable
                  orders={purchaseOrders.filter((po) => po.status === status.value || status.value === "all")}
                />
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
