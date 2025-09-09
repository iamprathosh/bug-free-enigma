import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, TrendingUp, TrendingDown, DollarSign, Package, Calendar, BarChart3 } from "lucide-react"
import { InventoryChart } from "@/components/charts/inventory-chart"
import { ProjectCostsChart } from "@/components/charts/project-costs-chart"
import { UsageTrendsChart } from "@/components/charts/usage-trends-chart"

export default function AnalyticsPage() {
  const kpis = [
    {
      title: "Inventory Turnover Rate",
      value: "4.2x",
      description: "Times per year",
      trend: "+0.3",
      trendUp: true,
      icon: Package,
    },
    {
      title: "Average Project ROI",
      value: "18.5%",
      description: "Return on investment",
      trend: "+2.1%",
      trendUp: true,
      icon: TrendingUp,
    },
    {
      title: "Cost Variance",
      value: "-3.2%",
      description: "Budget vs actual",
      trend: "-1.1%",
      trendUp: false,
      icon: DollarSign,
    },
    {
      title: "Stock Accuracy",
      value: "96.8%",
      description: "Inventory accuracy",
      trend: "+1.2%",
      trendUp: true,
      icon: BarChart3,
    },
  ]

  const topMaterials = [
    { name: "Concrete Blocks", usage: 2450, cost: 34500, trend: "+12%" },
    { name: "Steel Rebar", usage: 1890, cost: 28900, trend: "+8%" },
    { name: "Lumber 2x4", usage: 3200, cost: 19800, trend: "-3%" },
    { name: "Electrical Wire", usage: 890, cost: 15600, trend: "+15%" },
    { name: "Cement Bags", usage: 1200, cost: 12400, trend: "+5%" },
  ]

  const projectPerformance = [
    { name: "Downtown Office", completion: 85, budget: 450000, spent: 320000, efficiency: "Good" },
    { name: "Residential Complex", completion: 72, budget: 680000, spent: 520000, efficiency: "Excellent" },
    { name: "Shopping Center", completion: 68, budget: 890000, spent: 650000, efficiency: "Good" },
    { name: "Warehouse Facility", completion: 92, budget: 320000, spent: 280000, efficiency: "Poor" },
    { name: "School Building", completion: 45, budget: 750000, spent: 420000, efficiency: "Excellent" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics & Reports</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into your construction inventory and project performance.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Date Range
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={kpi.trendUp ? "default" : "destructive"} className="text-xs">
                  {kpi.trendUp ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                  {kpi.trend}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{kpi.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="inventory" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="usage">Usage</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Inventory Value Trend</CardTitle>
                <CardDescription>Monthly inventory value changes</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <InventoryChart />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Materials by Usage</CardTitle>
                <CardDescription>Most consumed materials this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topMaterials.map((material, index) => (
                    <div key={material.name} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">#{index + 1}</span>
                          <span className="text-sm font-medium">{material.name}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {material.usage} units • ${material.cost.toLocaleString()}
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {material.trend}
                      </Badge>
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
              <CardDescription>Budget allocation and spending across projects</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <ProjectCostsChart />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Material Usage Trends</CardTitle>
              <CardDescription>Weekly consumption patterns by category</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <UsageTrendsChart />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Project Performance Dashboard</CardTitle>
              <CardDescription>Completion status and budget efficiency</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projectPerformance.map((project) => (
                  <div key={project.name} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{project.name}</h4>
                      <Badge
                        variant={
                          project.efficiency === "Excellent"
                            ? "default"
                            : project.efficiency === "Good"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {project.efficiency}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Completion:</span>
                        <div className="font-medium">{project.completion}%</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Budget:</span>
                        <div className="font-medium">${project.budget.toLocaleString()}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Spent:</span>
                        <div className="font-medium">${project.spent.toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${project.completion}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
