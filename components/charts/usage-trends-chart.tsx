"use client"

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  { week: "Week 1", concrete: 45, steel: 32, lumber: 28, electrical: 15 },
  { week: "Week 2", concrete: 52, steel: 38, lumber: 35, electrical: 22 },
  { week: "Week 3", concrete: 48, steel: 42, lumber: 31, electrical: 18 },
  { week: "Week 4", concrete: 61, steel: 35, lumber: 42, electrical: 25 },
  { week: "Week 5", concrete: 55, steel: 48, lumber: 38, electrical: 20 },
  { week: "Week 6", concrete: 67, steel: 52, lumber: 45, electrical: 28 },
]

export function UsageTrendsChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={data}>
        <XAxis
          dataKey="week"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
        />
        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-3 shadow-sm">
                  <div className="grid gap-2">
                    <div className="font-medium">{label}</div>
                    <div className="grid grid-cols-1 gap-1">
                      {payload.map((entry, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-sm capitalize" style={{ color: entry.color }}>
                            {entry.dataKey}:
                          </span>
                          <span className="font-medium">{entry.value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            }
            return null
          }}
        />
        <Line type="monotone" dataKey="concrete" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="steel" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="lumber" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="electrical" stroke="hsl(var(--chart-4))" strokeWidth={2} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
