import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Truck,
  Plus,
  Search,
  Filter,
  Phone,
  Mail,
  MapPin,
  MoreHorizontal,
  Edit,
  Eye,
  Trash2,
  Star,
  DollarSign,
  Package,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

// Real vendor data imported from Excel
const vendors = [
  {
    id: "1000",
    name: "Internal Order",
    contact_person: "",
    email: "jerinsebastian@bandbconcrete.com",
    phone: "(555) 123-4567",
    address: " ,  ",
    payment_terms: "Net 30",
    is_active: true,
    rating: 4.5,
    total_orders: 15,
    total_spent: 35000,
    last_order_date: "2024-01-15",
    categories: ["Construction"],
    performance: "good",
  },
  {
    id: "1001",
    name: "Arman Supply Inc.",
    contact_person: "Lou",
    email: "armansupplyinc@gmail.com",
    phone: "8453586446",
    address: "381 Route 59 West Nyack, NY 10994.0",
    payment_terms: "Net 30",
    is_active: true,
    rating: 4.5,
    total_orders: 15,
    total_spent: 35000,
    last_order_date: "2024-01-15",
    categories: ["Construction"],
    performance: "good",
  },
  {
    id: "1002",
    name: "Azores Concrete Pumping LLC",
    contact_person: "",
    email: "simpac24@aol.com",
    phone: "9148049101",
    address: "852 Franklin Ave. Franklin Lakes, NJ 7417.0",
    payment_terms: "Net 30",
    is_active: true,
    rating: 4.5,
    total_orders: 15,
    total_spent: 35000,
    last_order_date: "2024-01-15",
    categories: ["Construction"],
    performance: "good",
  },
  {
    id: "1003",
    name: "Beckerle Lumber Supply Co Inc",
    contact_person: "",
    email: "office@beckerlelumber.com",
    phone: "8453594633",
    address: "P.O Box 649 3 Chestnut St Spring Valley, NY 10977.0",
    payment_terms: "Net 30",
    is_active: true,
    rating: 4.5,
    total_orders: 15,
    total_spent: 35000,
    last_order_date: "2024-01-15",
    categories: ["Construction"],
    performance: "good",
  },
  {
    id: "1004",
    name: "Bonded Concrete",
    contact_person: "",
    email: "ar@bondedconcrete.com",
    phone: "5182735800",
    address: "PO Box 189 Watervliet, NY 12189.0",
    payment_terms: "Net 30",
    is_active: true,
    rating: 4.5,
    total_orders: 15,
    total_spent: 35000,
    last_order_date: "2024-01-15",
    categories: ["Construction"],
    performance: "good",
  },
  {
    id: "1005",
    name: "Brewster Transit Mix",
    contact_person: "",
    email: "Marilyn.tyree@brewstertransitmix.com",
    phone: "8453594633",
    address: "31 Field Lane Brewster, NY 10509.0",
    payment_terms: "Net 30",
    is_active: true,
    rating: 4.5,
    total_orders: 15,
    total_spent: 35000,
    last_order_date: "2024-01-15",
    categories: ["Construction"],
    performance: "good",
  },
  {
    id: "1006",
    name: "Byram Concrete & Supply LLC",
    contact_person: "",
    email: "billing@byramconcrete.com",
    phone: "8452794270",
    address: "PO Box 410 Brewster, NY 10509.0",
    payment_terms: "Net 30",
    is_active: true,
    rating: 4.5,
    total_orders: 15,
    total_spent: 35000,
    last_order_date: "2024-01-15",
    categories: ["Construction"],
    performance: "good",
  },
  {
    id: "1007",
    name: "Dakota Concrete Services",
    contact_person: "",
    email: "AR@DAKOTA-CONCRETE.COM",
    phone: "9146824477",
    address: "51 Route 100 Briarcliff Manor, NY 10510.0",
    payment_terms: "Net 30",
    is_active: true,
    rating: 4.5,
    total_orders: 15,
    total_spent: 35000,
    last_order_date: "2024-01-15",
    categories: ["Construction"],
    performance: "good",
  },
  {
    id: "1008",
    name: "Danbury Concrete Pumping LLC",
    contact_person: "",
    email: "vcarvalho@danburyconcretepumpingllc.com",
    phone: "2037918087",
    address: "2 Durham Road Danbury, CT 6811.0",
    payment_terms: "Net 30",
    is_active: true,
    rating: 4.5,
    total_orders: 15,
    total_spent: 35000,
    last_order_date: "2024-01-15",
    categories: ["Construction"],
    performance: "good",
  },
  {
    id: "1009",
    name: "Dick's Concrete Company",
    contact_person: "Renee",
    email: "dicksconcreteny@aol.com",
    phone: "8453745966",
    address: "1053 County Route 37 New Hampton, NY 10958.0",
    payment_terms: "Net 30",
    is_active: true,
    rating: 4.5,
    total_orders: 15,
    total_spent: 35000,
    last_order_date: "2024-01-15",
    categories: ["Construction"],
    performance: "good",
  },
]

const vendorCategories = ["All", "Masonry", "Steel", "Lumber", "Electrical", "HVAC", "Plumbing", "General"]

function VendorStats() {
  const activeVendors = vendors.filter((v) => v.is_active).length
  const totalSpent = vendors.reduce((sum, vendor) => sum + vendor.total_spent, 0)
  const totalOrders = vendors.reduce((sum, vendor) => sum + vendor.total_orders, 0)
  const avgRating = vendors.reduce((sum, vendor) => sum + vendor.rating, 0) / vendors.length

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Vendors</CardTitle>
          <Truck className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activeVendors}</div>
          <p className="text-xs text-muted-foreground">Suppliers in network</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${totalSpent.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">All-time purchases</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
          <Package className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalOrders}</div>
          <p className="text-xs text-muted-foreground">Purchase orders placed</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
          <Star className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{avgRating.toFixed(1)}</div>
          <p className="text-xs text-muted-foreground">Vendor performance</p>
        </CardContent>
      </Card>
    </div>
  )
}

function VendorCard({ vendor }: { vendor: (typeof vendors)[0] }) {
  const performanceColors = {
    excellent: "bg-primary text-primary-foreground",
    good: "bg-accent text-accent-foreground",
    average: "bg-secondary text-secondary-foreground",
    poor: "bg-destructive text-destructive-foreground",
  }

  return (
    <Card className={`${!vendor.is_active ? "opacity-60" : ""} hover:shadow-md transition-shadow`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg flex items-center gap-2">
              {vendor.name}
              {!vendor.is_active && <Badge variant="secondary">Inactive</Badge>}
            </CardTitle>
            <CardDescription>{vendor.contact_person}</CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/vendors/${vendor.id}`}>
                  <Eye className="mr-2 h-4 w-4" />
                  View Details
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/vendors/${vendor.id}/edit`}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Vendor
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/purchase-orders/new?vendor=${vendor.id}`}>
                  <Package className="mr-2 h-4 w-4" />
                  Create PO
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Vendor
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <Badge className={performanceColors[vendor.performance as keyof typeof performanceColors]}>
            {vendor.performance}
          </Badge>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span className="text-sm font-medium">{vendor.rating}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">{vendor.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span>{vendor.phone}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
            <span className="text-xs leading-relaxed">{vendor.address}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {vendor.categories.map((category) => (
            <Badge key={category} variant="outline" className="text-xs">
              {category}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Total Orders:</span>
            <div className="font-medium">{vendor.total_orders}</div>
          </div>
          <div>
            <span className="text-muted-foreground">Total Spent:</span>
            <div className="font-medium">${vendor.total_spent.toLocaleString()}</div>
          </div>
          <div>
            <span className="text-muted-foreground">Payment Terms:</span>
            <div className="font-medium">{vendor.payment_terms}</div>
          </div>
          <div>
            <span className="text-muted-foreground">Last Order:</span>
            <div className="font-medium">{new Date(vendor.last_order_date).toLocaleDateString()}</div>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button size="sm" asChild className="flex-1">
            <Link href={`/vendors/${vendor.id}`}>View Details</Link>
          </Button>
          <Button size="sm" variant="outline" asChild>
            <Link href={`/purchase-orders/new?vendor=${vendor.id}`}>Create PO</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function VendorTable({ vendors: vendorList }: { vendors: typeof vendors }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Vendor Name</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Categories</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead>Orders</TableHead>
            <TableHead>Total Spent</TableHead>
            <TableHead>Payment Terms</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[70px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vendorList.map((vendor) => (
            <TableRow key={vendor.id}>
              <TableCell>
                <div>
                  <div className="font-medium">{vendor.name}</div>
                  <div className="text-sm text-muted-foreground">{vendor.contact_person}</div>
                </div>
              </TableCell>
              <TableCell>
                <div className="space-y-1">
                  <div className="text-sm">{vendor.email}</div>
                  <div className="text-sm text-muted-foreground">{vendor.phone}</div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {vendor.categories.slice(0, 2).map((category) => (
                    <Badge key={category} variant="outline" className="text-xs">
                      {category}
                    </Badge>
                  ))}
                  {vendor.categories.length > 2 && (
                    <Badge variant="outline" className="text-xs">
                      +{vendor.categories.length - 2}
                    </Badge>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="font-medium">{vendor.rating}</span>
                </div>
              </TableCell>
              <TableCell className="font-medium">{vendor.total_orders}</TableCell>
              <TableCell className="font-medium">${vendor.total_spent.toLocaleString()}</TableCell>
              <TableCell>{vendor.payment_terms}</TableCell>
              <TableCell>
                <Badge variant={vendor.is_active ? "default" : "secondary"}>
                  {vendor.is_active ? "Active" : "Inactive"}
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
                      <Link href={`/vendors/${vendor.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/vendors/${vendor.id}/edit`}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Vendor
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href={`/purchase-orders/new?vendor=${vendor.id}`}>
                        <Package className="mr-2 h-4 w-4" />
                        Create PO
                      </Link>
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

export default function VendorsPage() {
  const activeVendors = vendors.filter((v) => v.is_active)
  const inactiveVendors = vendors.filter((v) => !v.is_active)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Vendor Management</h1>
          <p className="text-muted-foreground">Manage suppliers, track performance, and handle purchase orders</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/purchase-orders">
              <Package className="mr-2 h-4 w-4" />
              Purchase Orders
            </Link>
          </Button>
          <Button asChild>
            <Link href="/vendors/new">
              <Plus className="mr-2 h-4 w-4" />
              Add Vendor
            </Link>
          </Button>
        </div>
      </div>

      <VendorStats />

      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">All Vendors ({vendors.length})</TabsTrigger>
            <TabsTrigger value="active">Active ({activeVendors.length})</TabsTrigger>
            <TabsTrigger value="inactive">Inactive ({inactiveVendors.length})</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search vendors..." className="pl-8 w-[300px]" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {vendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {activeVendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="inactive" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {inactiveVendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Vendor Performance Analysis</CardTitle>
              <CardDescription>Detailed performance metrics and ratings for all vendors</CardDescription>
            </CardHeader>
            <CardContent>
              <VendorTable vendors={vendors.sort((a, b) => b.rating - a.rating)} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
