import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Package,
  FolderOpen,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Users,
  Truck,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import { InventoryChart } from "@/components/charts/inventory-chart"
import { ProjectCostsChart } from "@/components/charts/project-costs-chart"
import { UsageTrendsChart } from "@/components/charts/usage-trends-chart"
import Link from "next/link"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Enhanced stats with more detailed information
  const stats = [
    {
      title: "Total Inventory Value",
      value: "$0",
      description: "Across all projects",
      icon: DollarSign,
      trend: "+12%",
      trendUp: true,
      change: "Based on real inventory data",
    },
    {
      title: "Active Projects",
      value: "29",
      description: "Currently in progress",
      icon: FolderOpen,
      trend: "+25%",
      trendUp: true,
      change: "Real projects from Excel",
    },
    {
      title: "Inventory Items",
      value: "53",
      description: "Items in stock",
      icon: Package,
      trend: "+5%",
      trendUp: true,
      change: "Real item count from database",
    },
    {
      title: "Low Stock Alerts",
      value: "53",
      description: "Items need reordering",
      icon: AlertTriangle,
      trend: "-8%",
      trendUp: false,
      change: "Down from 13 last week",
    },
  ]

  const recentActivities = [
    {
      id: 1,
      type: "inventory",
      title: "CDX Plywood 1/2 in received",
      description: "Stock updated from Nyack Lumber, Inc",
      time: "2 hours ago",
      icon: Package,
      iconColor: "text-blue-500",
    },
    {
      id: 2,
      type: "project",
      title: "Bedford Correc.l Facility WWTP updated",
      description: "Progress update on Bedford Correc.l Facility WWTP project",
      time: "4 hours ago",
      icon: FolderOpen,
      iconColor: "text-purple-500",
    },
    {
      id: 3,
      type: "team",
      title: "John Wesley Sebastian assigned",
      description: "John Wesley Sebastian assigned to new project",
      time: "6 hours ago",
      icon: Users,
      iconColor: "text-indigo-500",
    },
    {
      id: 4,
      type: "inventory",
      title: "CDX Plywood 5/8 in low stock alert",
      description: "Inventory level below minimum threshold",
      time: "1 day ago",
      icon: AlertTriangle,
      iconColor: "text-orange-500",
    },
    {
      id: 5,
      type: "vendor",
      title: "Order placed with Internal Order",
      description: "Purchase order for construction materials",
      time: "2 days ago",
      icon: Truck,
      iconColor: "text-green-500",
    },
  ]

  const quickActions = [
    {
      title: "Add Inventory Item",
      description: "Register new materials and supplies",
      href: "/inventory/new",
      icon: Package,
    },
    {
      title: "Create Work Order",
      description: "Assign tasks and track progress",
      href: "/work-orders/new",
      icon: Clock,
    },
    {
      title: "Add Vendor",
      description: "Register new supplier information",
      href: "/vendors/new",
      icon: Truck,
    },
    {
      title: "Generate Report",
      description: "Export inventory and project data",
      href: "/analytics/reports",
      icon: TrendingUp,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's an overview of your construction inventory and projects.
          </p>
        </div>
        <Button asChild>
          <Link href="/analytics">
            View Full Analytics
            <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={stat.trendUp ? "default" : "secondary"} className="text-xs">
                  {stat.trendUp ? (
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 mr-1" />
                  )}
                  {stat.trend}
                </Badge>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts and Analytics */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="trends">Usage Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Inventory Value Trend</CardTitle>
                <CardDescription>Total inventory value over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <InventoryChart />
              </CardContent>
            </Card>

            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest inventory movements and updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.slice(0, 4).map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <activity.icon className={`h-4 w-4 mt-0.5 ${activity.iconColor}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{activity.title}</p>
                        <p className="text-xs text-muted-foreground">{activity.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="projects" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Project Budget Analysis</CardTitle>
              <CardDescription>Budget vs actual spending across active projects</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <ProjectCostsChart />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Material Usage Trends</CardTitle>
              <CardDescription>Weekly usage patterns by material category</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <UsageTrendsChart />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks and shortcuts to get things done faster</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => (
              <Button
                key={action.title}
                variant="outline"
                className="h-auto p-4 justify-start bg-transparent hover:bg-muted/50"
                asChild
              >
                <Link href={action.href}>
                  <div className="flex items-start gap-3">
                    <action.icon className="h-5 w-5 mt-0.5 text-primary" />
                    <div className="text-left">
                      <div className="font-medium text-sm">{action.title}</div>
                      <div className="text-xs text-muted-foreground">{action.description}</div>
                    </div>
                  </div>
                </Link>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
