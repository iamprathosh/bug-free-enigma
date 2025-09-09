import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Search, Filter, TrendingUp, Package, ShoppingCart, Wrench, RotateCcw, Calendar } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

// Mock transaction data
const transactions = [
  {
    id: "1",
    item_name: "Concrete Blocks - 8x8x16",
    transaction_type: "purchase",
    quantity: 200,
    unit_cost: 2.85,
    total_cost: 570.0,
    reference_number: "PO-2024-001",
    project_name: "Downtown Office",
    created_by: "John Smith",
    created_at: "2024-01-15T10:30:00Z",
    notes: "Delivery from ABC Masonry Supply",
  },
  {
    id: "2",
    item_name: "Steel Rebar #4 (1/2 inch)",
    transaction_type: "usage",
    quantity: -25,
    unit_cost: 12.5,
    total_cost: -312.5,
    reference_number: "WO-2024-015",
    project_name: "Residential Complex",
    created_by: "Mike Johnson",
    created_at: "2024-01-14T14:20:00Z",
    notes: "Foundation work - Building A",
  },
  {
    id: "3",
    item_name: "Portland Cement - 94lb Bags",
    transaction_type: "usage",
    quantity: -10,
    unit_cost: 8.95,
    total_cost: -89.5,
    reference_number: "WO-2024-012",
    project_name: "Shopping Center",
    created_by: "Sarah Davis",
    created_at: "2024-01-13T09:15:00Z",
    notes: "Concrete mixing for sidewalks",
  },
  {
    id: "4",
    item_name: "Lumber 2x4x8 Pressure Treated",
    transaction_type: "purchase",
    quantity: 150,
    unit_cost: 6.25,
    total_cost: 937.5,
    reference_number: "PO-2024-003",
    project_name: null,
    created_by: "Tom Wilson",
    created_at: "2024-01-12T16:45:00Z",
    notes: "Stock replenishment",
  },
  {
    id: "5",
    item_name: "Electrical Wire 12 AWG",
    transaction_type: "adjustment",
    quantity: -50,
    unit_cost: 0.85,
    total_cost: -42.5,
    reference_number: "ADJ-2024-001",
    project_name: null,
    created_by: "Admin User",
    created_at: "2024-01-11T11:30:00Z",
    notes: "Inventory count adjustment - damaged wire",
  },
]

const transactionTypes = [
  { value: "all", label: "All Transactions", icon: Package },
  { value: "purchase", label: "Purchases", icon: ShoppingCart },
  { value: "usage", label: "Usage", icon: Wrench },
  { value: "adjustment", label: "Adjustments", icon: RotateCcw },
]

function TransactionIcon({ type }: { type: string }) {
  switch (type) {
    case "purchase":
      return <ShoppingCart className="h-4 w-4 text-green-600" />
    case "usage":
      return <Wrench className="h-4 w-4 text-blue-600" />
    case "adjustment":
      return <RotateCcw className="h-4 w-4 text-orange-600" />
    default:
      return <Package className="h-4 w-4 text-gray-600" />
  }
}

function TransactionBadge({ type }: { type: string }) {
  const variants = {
    purchase: "default",
    usage: "secondary",
    adjustment: "outline",
  } as const

  return (
    <Badge variant={variants[type as keyof typeof variants] || "outline"}>
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </Badge>
  )
}

function TransactionsTable({ transactions: txns }: { transactions: typeof transactions }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Type</TableHead>
            <TableHead>Item</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Unit Cost</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Reference</TableHead>
            <TableHead>Project</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Created By</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {txns.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <TransactionIcon type={transaction.transaction_type} />
                  <TransactionBadge type={transaction.transaction_type} />
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{transaction.item_name}</div>
                  {transaction.notes && <div className="text-sm text-muted-foreground">{transaction.notes}</div>}
                </div>
              </TableCell>
              <TableCell>
                <span className={`font-medium ${transaction.quantity > 0 ? "text-green-600" : "text-red-600"}`}>
                  {transaction.quantity > 0 ? "+" : ""}
                  {transaction.quantity}
                </span>
              </TableCell>
              <TableCell>${transaction.unit_cost.toFixed(2)}</TableCell>
              <TableCell>
                <span className={`font-medium ${transaction.total_cost > 0 ? "text-green-600" : "text-red-600"}`}>
                  {transaction.total_cost > 0 ? "+" : ""}${transaction.total_cost.toFixed(2)}
                </span>
              </TableCell>
              <TableCell>
                <code className="text-sm bg-muted px-2 py-1 rounded">{transaction.reference_number}</code>
              </TableCell>
              <TableCell>
                {transaction.project_name ? (
                  <Badge variant="outline">{transaction.project_name}</Badge>
                ) : (
                  <span className="text-muted-foreground">-</span>
                )}
              </TableCell>
              <TableCell>{new Date(transaction.created_at).toLocaleDateString()}</TableCell>
              <TableCell>{transaction.created_by}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default function TransactionsPage() {
  const purchaseTransactions = transactions.filter((t) => t.transaction_type === "purchase")
  const usageTransactions = transactions.filter((t) => t.transaction_type === "usage")
  const adjustmentTransactions = transactions.filter((t) => t.transaction_type === "adjustment")

  const totalPurchases = purchaseTransactions.reduce((sum, t) => sum + t.total_cost, 0)
  const totalUsage = Math.abs(usageTransactions.reduce((sum, t) => sum + t.total_cost, 0))
  const totalAdjustments = Math.abs(adjustmentTransactions.reduce((sum, t) => sum + t.total_cost, 0))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Transactions</h1>
          <p className="text-muted-foreground">Track all inventory movements, purchases, usage, and adjustments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/inventory">
              <Package className="mr-2 h-4 w-4" />
              Back to Inventory
            </Link>
          </Button>
          <Button asChild>
            <Link href="/inventory/transactions/new">
              <Plus className="mr-2 h-4 w-4" />
              Add Transaction
            </Link>
          </Button>
        </div>
      </div>

      {/* Transaction Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Purchases</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalPurchases.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{purchaseTransactions.length} transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Usage</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">${totalUsage.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{usageTransactions.length} transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Adjustments</CardTitle>
            <RotateCcw className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">${totalAdjustments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{adjustmentTransactions.length} transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Movement</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(totalPurchases - totalUsage - totalAdjustments).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">This period</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            {transactionTypes.map((type) => (
              <TabsTrigger key={type.value} value={type.value} className="flex items-center gap-2">
                <type.icon className="h-4 w-4" />
                {type.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search transactions..." className="pl-8 w-[300px]" />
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
              <CardTitle>All Transactions</CardTitle>
              <CardDescription>Complete history of all inventory movements</CardDescription>
            </CardHeader>
            <CardContent>
              <TransactionsTable transactions={transactions} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="purchase" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Purchase Transactions</CardTitle>
              <CardDescription>Materials and supplies received into inventory</CardDescription>
            </CardHeader>
            <CardContent>
              <TransactionsTable transactions={purchaseTransactions} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Usage Transactions</CardTitle>
              <CardDescription>Materials consumed by projects and work orders</CardDescription>
            </CardHeader>
            <CardContent>
              <TransactionsTable transactions={usageTransactions} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="adjustment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Adjustment Transactions</CardTitle>
              <CardDescription>Inventory corrections and manual adjustments</CardDescription>
            </CardHeader>
            <CardContent>
              <TransactionsTable transactions={adjustmentTransactions} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
