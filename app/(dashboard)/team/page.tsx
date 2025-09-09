import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  Plus,
  Search,
  Filter,
  Mail,
  Phone,
  MapPin,
  Calendar,
  MoreHorizontal,
  Edit,
  Trash2,
  UserPlus,
  Clock,
  CheckCircle,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Mock team data
// Real employee data from Excel
const teamMembers = [
  {
    id: "1001",
    name: "John Wesley Sebastian",
    position: "Super Admin",
    email: "john.wesley.sebastian@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "Super Admin should be able to add new people and assign them access",
  },
  {
    id: "1002",
    name: "Vincent Jennosa",
    position: "Super Admin",
    email: "vincent.jennosa@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "Admin should be able to add new items, log inventory in, correct any discrepancy",
  },
  {
    id: "1003",
    name: "Mathieu Blandin",
    position: "Admin",
    email: "mathieu.blandin@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1004",
    name: "Timothy Hoey",
    position: "Employee",
    email: "timothy.hoey@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1005",
    name: "Jerin Lesley Sebastian",
    position: "Admin",
    email: "jerin.lesley.sebastian@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1006",
    name: "Gilma Kelly",
    position: "Employee",
    email: "gilma.kelly@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1007",
    name: "Winder L Alvarez",
    position: "Employee",
    email: "winder.l.alvarez@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1008",
    name: "Julio C Alvarracin",
    position: "Log Inventory",
    email: "julio.c.alvarracin@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1009",
    name: "Segundo E Castillo",
    position: "Employee",
    email: "segundo.e.castillo@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1010",
    name: "Jaime L Criollo",
    position: "Employee",
    email: "jaime.l.criollo@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1011",
    name: "Juan C Duchi",
    position: "Log Inventory",
    email: "juan.c.duchi@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1012",
    name: "Miguel Espinoza",
    position: "Employee",
    email: "miguel.espinoza@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1013",
    name: "Rui Fidalgo",
    position: "Log Inventory",
    email: "rui.fidalgo@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1014",
    name: "Patricio F Guallpa",
    position: "Log Inventory",
    email: "patricio.f.guallpa@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1015",
    name: "Segundo I Naula",
    position: "Log Inventory",
    email: "segundo.i.naula@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1016",
    name: "Justo G Paredes",
    position: "Log Inventory",
    email: "justo.g.paredes@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1017",
    name: "Darwin J Rivas",
    position: "Employee",
    email: "darwin.j.rivas@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1018",
    name: "Colin Smallman",
    position: "Log Inventory",
    email: "colin.smallman@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1019",
    name: "Luis A Urgiles",
    position: "Employee",
    email: "luis.a.urgiles@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
  {
    id: "1020",
    name: "Fernando M Urgiles",
    position: "Employee",
    email: "fernando.m.urgiles@bandbconcrete.com",
    phone: "(555) 123-4567",
    is_active: true,
    hire_date: "2024-01-15",
    department: "Construction",
    notes: "",
  },
];


const departments = ["All", "Management", "Electrical", "Plumbing", "Construction", "HVAC"]

function TeamStats() {
  const totalMembers = teamMembers.length
  const activeMembers = teamMembers.filter((member) => member.status === "active").length
  const onLeaveMembers = teamMembers.filter((member) => member.status === "on-leave").length
  const totalActiveTasks = teamMembers.reduce((sum, member) => sum + member.active_tasks, 0)

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Team Members</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalMembers}</div>
          <p className="text-xs text-muted-foreground">Across all departments</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Members</CardTitle>
          <CheckCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{activeMembers}</div>
          <p className="text-xs text-muted-foreground">Currently working</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">On Leave</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{onLeaveMembers}</div>
          <p className="text-xs text-muted-foreground">Temporarily unavailable</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Tasks</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalActiveTasks}</div>
          <p className="text-xs text-muted-foreground">Tasks in progress</p>
        </CardContent>
      </Card>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const variants = {
    active: "bg-primary text-primary-foreground",
    "on-leave": "bg-accent text-accent-foreground",
    inactive: "bg-muted text-muted-foreground",
  }

  return (
    <Badge className={variants[status as keyof typeof variants] || variants.active}>
      {status.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
    </Badge>
  )
}

function TeamMemberCard({ member }: { member: any }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
            <AvatarFallback className="bg-primary text-primary-foreground">
              {member.name
                .split(" ")
                .map((n: string) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-lg">{member.name}</h3>
              <StatusBadge status={member.status} />
            </div>
            <p className="text-sm text-muted-foreground mb-1">{member.role}</p>
            <p className="text-sm text-muted-foreground mb-3">{member.department}</p>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{member.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{member.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{member.location}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Active Tasks:</span>
                  <div className="font-medium">{member.active_tasks}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Completed:</span>
                  <div className="font-medium">{member.completed_tasks}</div>
                </div>
              </div>
              {member.current_projects.length > 0 && (
                <div className="mt-3">
                  <span className="text-muted-foreground text-sm">Current Projects:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {member.current_projects.map((project: string) => (
                      <Badge key={project} variant="outline" className="text-xs">
                        {project}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function TeamTable({ members }: { members: typeof teamMembers }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Member</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Tasks</TableHead>
            <TableHead>Hire Date</TableHead>
            <TableHead className="w-[70px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => (
            <TableRow key={member.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{member.name}</div>
                    <div className="text-sm text-muted-foreground">{member.location}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>{member.role}</TableCell>
              <TableCell>
                <Badge variant="outline">{member.department}</Badge>
              </TableCell>
              <TableCell>
                <StatusBadge status={member.status} />
              </TableCell>
              <TableCell>
                <div className="space-y-1">
                  <div className="text-sm">{member.email}</div>
                  <div className="text-sm text-muted-foreground">{member.phone}</div>
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  <div>Active: {member.active_tasks}</div>
                  <div className="text-muted-foreground">Done: {member.completed_tasks}</div>
                </div>
              </TableCell>
              <TableCell>{new Date(member.hire_date).toLocaleDateString()}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <UserPlus className="mr-2 h-4 w-4" />
                      Assign Task
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Remove Member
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

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Team Management</h1>
          <p className="text-muted-foreground">Manage your construction team members and their assignments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Member
          </Button>
        </div>
      </div>

      <TeamStats />

      <Tabs defaultValue="cards" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="cards">Card View</TabsTrigger>
            <TabsTrigger value="table">Table View</TabsTrigger>
            <TabsTrigger value="departments">By Department</TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search team members..." className="pl-8 w-[300px]" />
            </div>
          </div>
        </div>

        <TabsContent value="cards" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="table" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Team Members</CardTitle>
              <CardDescription>Complete list of all team members across departments</CardDescription>
            </CardHeader>
            <CardContent>
              <TeamTable members={teamMembers} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="departments" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {departments.slice(1).map((department) => {
              const deptMembers = teamMembers.filter((member) => member.department === department)
              const activeDeptMembers = deptMembers.filter((member) => member.status === "active").length

              return (
                <Card key={department}>
                  <CardHeader>
                    <CardTitle className="text-lg">{department}</CardTitle>
                    <CardDescription>
                      {deptMembers.length} members • {activeDeptMembers} active
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {deptMembers.map((member) => (
                        <div key={member.id} className="flex items-center gap-3 p-2 border rounded">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                              {member.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm">{member.name}</div>
                            <div className="text-xs text-muted-foreground">{member.role}</div>
                          </div>
                          <StatusBadge status={member.status} />
                        </div>
                      ))}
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
