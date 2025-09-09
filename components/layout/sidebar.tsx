"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  Building2,
  LayoutDashboard,
  Package,
  FolderOpen,
  Users,
  Truck,
  ClipboardList,
  BarChart3,
  Settings,
  Menu,
  LogOut,
  HardHat,
  Clock,
} from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Inventory",
    href: "/inventory",
    icon: Package,
  },
  {
    name: "Projects",
    href: "/projects",
    icon: FolderOpen,
  },
  {
    name: "Vendors",
    href: "/vendors",
    icon: Truck,
  },
  {
    name: "Work Orders",
    href: "/work-orders",
    icon: ClipboardList,
  },
  {
    name: "Team",
    href: "/team",
    icon: Users,
  },
  {
    name: "Worker Dashboard",
    href: "/worker",
    icon: HardHat,
  },
  {
    name: "Time Tracking",
    href: "/worker/time-tracking",
    icon: Clock,
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/auth/login")
  }

  return (
    <div className={cn("flex flex-col h-full bg-muted/20", className)}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 bg-primary rounded-xl">
            <Building2 className="h-7 w-7 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">BuildBuddy</h2>
            <p className="text-xs text-muted-foreground">Construction Management</p>
          </div>
        </div>
        <nav className="space-y-2">
          {navigation.map((item) => (
            <Button
              key={item.name}
              variant={pathname === item.href ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-11 px-3 text-sm font-medium",
                pathname === item.href 
                  ? "bg-secondary text-secondary-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
              asChild
            >
              <Link href={item.href}>
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            </Button>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-6">
        <Button 
          variant="outline" 
          className="w-full justify-start gap-3 h-11 text-muted-foreground hover:text-foreground" 
          onClick={handleSignOut}
        >
          <LogOut className="h-5 w-5" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}

export function MobileSidebar() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="shrink-0 lg:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex flex-col p-0 w-80">
        <Sidebar className="bg-background" />
      </SheetContent>
    </Sheet>
  )
}
