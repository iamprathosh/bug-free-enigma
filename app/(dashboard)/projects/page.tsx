import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  FolderOpen,
  Plus,
  Search,
  Filter,
  Calendar,
  DollarSign,
  Users,
  MapPin,
  MoreHorizontal,
  Edit,
  Eye,
  Trash2,
  AlertTriangle,
  TrendingUp,
  Clock,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"

// Real project data imported from Excel
const projects = [
  {
    id: "21108",
    name: "Bedford Correc.l Facility WWTP",
    description: "Construction project - Bedford Correc.l Facility WWTP",
    location: "Bedford Hills, NY",
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    budget: 954500,
    spent: 706330,
    status: "in-progress",
    completion: 74,
    project_manager: "Project Manager",
    team_size: 10,
    priority: "medium",
    category: "Commercial",
  },
  {
    id: "23072",
    name: "Florida Water Filtration",
    description: "Construction project - Florida Water Filtration",
    location: "Florida, NY",
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    budget: 173000,
    spent: 128020,
    status: "in-progress",
    completion: 74,
    project_manager: "Project Manager",
    team_size: 10,
    priority: "medium",
    category: "Commercial",
  },
  {
    id: "23099",
    name: "Delano Hitch",
    description: "Construction project - Delano Hitch",
    location: "Newburgh, NY",
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    budget: 315000,
    spent: 233100,
    status: "in-progress",
    completion: 74,
    project_manager: "Project Manager",
    team_size: 10,
    priority: "medium",
    category: "Commercial",
  },
  {
    id: "23108",
    name: "WTP Lewisboro",
    description: "Construction project - WTP Lewisboro",
    location: "South Salem, NY",
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    budget: 299500,
    spent: 221630,
    status: "in-progress",
    completion: 74,
    project_manager: "Project Manager",
    team_size: 10,
    priority: "medium",
    category: "Commercial",
  },
  {
    id: "24021",
    name: "Twin Towers",
    description: "Construction project - Twin Towers",
    location: "Middletown, NY",
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    budget: 2700000,
    spent: 1998000,
    status: "in-progress",
    completion: 74,
    project_manager: "Project Manager",
    team_size: 10,
    priority: "medium",
    category: "Commercial",
  },
  {
    id: "24027",
    name: "Croton Harmon",
    description: "Construction project - Croton Harmon",
    location: "Croton-on-Hudson, NY",
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    budget: 108000,
    spent: 79920,
    status: "in-progress",
    completion: 74,
    project_manager: "Project Manager",
    team_size: 10,
    priority: "medium",
    category: "Commercial",
  },
  {
    id: "24030",
    name: "Beacon Pump Station",
    description: "Construction project - Beacon Pump Station",
    location: "Beacon, NY",
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    budget: 25600,
    spent: 18944,
    status: "in-progress",
    completion: 74,
    project_manager: "Project Manager",
    team_size: 10,
    priority: "medium",
    category: "Commercial",
  },
  {
    id: "24047",
    name: "Brewster H.S",
    description: "Construction project - Brewster H.S",
    location: "Brewster, NY",
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    budget: 65785,
    spent: 48680,
    status: "in-progress",
    completion: 74,
    project_manager: "Project Manager",
    team_size: 10,
    priority: "medium",
    category: "Commercial",
  },
  {
    id: "24053",
    name: "BOCES- Orange & Ulster",
    description: "Construction project - BOCES- Orange & Ulster",
    location: "Goshen, NY",
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    budget: 269000,
    spent: 199060,
    status: "in-progress",
    completion: 74,
    project_manager: "Project Manager",
    team_size: 10,
    priority: "medium",
    category: "Commercial",
  },
  {
    id: "24059",
    name: "Valley Cottage - Fisherman",
    description: "Construction project - Valley Cottage - Fisherman",
    location: "Valley Cottage, NY",
    start_date: "2024-01-01",
    end_date: "2024-12-31",
    budget: 148000,
    spent: 109520,
    status: "in-progress",
    completion: 74,
    project_manager: "Project Manager",
    team_size: 10,
    priority: "medium",
    category: "Commercial",
  },
]

const projectStatuses = [
  { value: "all", label: "All Projects", count: projects.length },
  { value: "planning", label: "Planning", count: projects.filter((p) => p.status === "planning").length },
  { value: "in-progress", label: "In Progress", count: projects.filter((p) => p.status === "in-progress").length },
  {
    value: "near-completion",
    label: "Near Completion",
    count: projects.filter((p) => p.status === "near-completion").length,
  },
  { value: "completed", label: "Completed", count: projects.filter((p) => p.status === "completed").length },
]

function ProjectStats() {
  const totalBudget = projects.reduce((sum, project) => sum + project.budget, 0)
  const totalSpent = projects.reduce((sum, project) => sum + project.spent, 0)
  const activeProjects = projects.filter((p) => p.status === "in-progress").length
  const avgCompletion = projects.reduce((sum, project) => sum + project.completion, 0) / projects.length

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${totalBudget.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">Across all projects</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${totalSpent.toLocaleString()}</div>
          <p className="text-xs text-muted-foreground">{((totalSpent / totalBudget) * 100).toFixed(1)}% of budget</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
          <FolderOpen className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activeProjects}</div>
          <p className="text-xs text-muted-foreground">Currently in progress</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Completion</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{avgCompletion.toFixed(1)}%</div>
          <p className="text-xs text-muted-foreground">Overall progress</p>
        </CardContent>
      </Card>
    </div>
  )
}

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  const budgetUsed = (project.spent / project.budget) * 100
  const daysRemaining = Math.ceil((new Date(project.end_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))

  const statusColors = {
    planning: "bg-accent text-accent-foreground",
    "in-progress": "bg-primary text-primary-foreground",
    "near-completion": "bg-secondary text-secondary-foreground",
    completed: "bg-muted text-muted-foreground",
  }

  const priorityColors = {
    high: "border-destructive",
    medium: "border-accent",
    low: "border-muted",
  }

  return (
    <Card
      className={`${priorityColors[project.priority as keyof typeof priorityColors]} hover:shadow-md transition-shadow`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{project.name}</CardTitle>
            <CardDescription className="line-clamp-2">{project.description}</CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/projects/${project.id}`}>
                  <Eye className="mr-2 h-4 w-4" />
                  View Details
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/projects/${project.id}/edit`}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Project
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Project
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <Badge className={statusColors[project.status as keyof typeof statusColors]}>
            {project.status.replace("-", " ")}
          </Badge>
          <Badge variant="outline">{project.category}</Badge>
          {project.priority === "high" && <AlertTriangle className="h-4 w-4 text-destructive" />}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">{project.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>{project.team_size} team members</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{daysRemaining > 0 ? `${daysRemaining} days left` : "Overdue"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">{project.project_manager}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span className="font-medium">{project.completion}%</span>
          </div>
          <Progress value={project.completion} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Budget Usage</span>
            <span className="font-medium">{budgetUsed.toFixed(1)}%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              ${project.spent.toLocaleString()} / ${project.budget.toLocaleString()}
            </span>
            <span
              className={`font-medium ${budgetUsed > 90 ? "text-destructive" : budgetUsed > 75 ? "text-accent" : "text-primary"}`}
            >
              ${(project.budget - project.spent).toLocaleString()} left
            </span>
          </div>
          <Progress
            value={budgetUsed}
            className={`h-2 ${budgetUsed > 90 ? "[&>div]:bg-destructive" : budgetUsed > 75 ? "[&>div]:bg-accent" : "[&>div]:bg-primary"}`}
          />
        </div>

        <div className="flex gap-2 pt-2">
          <Button size="sm" asChild className="flex-1">
            <Link href={`/projects/${project.id}`}>View Details</Link>
          </Button>
          <Button size="sm" variant="outline" asChild>
            <Link href={`/projects/${project.id}/inventory`}>Inventory</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Project Management</h1>
          <p className="text-muted-foreground">Manage construction projects, budgets, and timelines</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/work-orders">
              <Clock className="mr-2 h-4 w-4" />
              Work Orders
            </Link>
          </Button>
          <Button asChild>
            <Link href="/projects/new">
              <Plus className="mr-2 h-4 w-4" />
              New Project
            </Link>
          </Button>
        </div>
      </div>

      <ProjectStats />

      <Tabs defaultValue="all" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            {projectStatuses.map((status) => (
              <TabsTrigger key={status.value} value={status.value}>
                {status.label} ({status.count})
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search projects..." className="pl-8 w-[300px]" />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="planning" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((p) => p.status === "planning")
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((p) => p.status === "in-progress")
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="near-completion" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((p) => p.status === "near-completion")
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((p) => p.status === "completed")
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
