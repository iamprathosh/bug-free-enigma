"use client"

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { project: "Downtown Office", budget: 450000, spent: 320000, remaining: 130000 },
  { project: "Residential Complex", budget: 680000, spent: 520000, remaining: 160000 },
  { project: "Shopping Center", budget: 890000, spent: 650000, remaining: 240000 },
  { project: "Warehouse Facility", budget: 320000, spent: 280000, remaining: 40000 },
  { project: "School Building", budget: 750000, spent: 420000, remaining: 330000 },
]

export function ProjectCostsChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <XAxis
          dataKey="project"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
          angle={-45}
          textAnchor="end"
          height={80}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-3 shadow-sm">
                  <div className="grid gap-2">
                    <div className="font-medium">{label}</div>
                    <div className="grid grid-cols-1 gap-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Budget:</span>
                        <span className="font-medium">${payload[0]?.payload?.budget?.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Spent:</span>
                        <span className="font-medium text-red-600">
                          ${payload[0]?.payload?.spent?.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Remaining:</span>
                        <span className="font-medium text-green-600">
                          ${payload[0]?.payload?.remaining?.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            }
            return null
          }}
        />
        <Bar dataKey="spent" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
        <Bar dataKey="remaining" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
