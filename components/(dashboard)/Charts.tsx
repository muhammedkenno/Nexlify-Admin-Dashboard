"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const lineData = [
  { name: 'Jan', revenue: 42000 },
  { name: 'Feb', revenue: 38000 },
  { name: 'Mar', revenue: 51000 },
  { name: 'Apr', revenue: 47000 },
  { name: 'May', revenue: 68000 },
  { name: 'Jun', revenue: 72000 },
];

const pieData = [
  { name: 'Completed', value: 68, fill: '#22c55e' },
  { name: 'Pending', value: 22, fill: '#eab308' },
  { name: 'Cancelled', value: 10, fill: '#ef4444' },
];

export default function DashboardCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
      {/* Line Chart */}
      <div className="lg:col-span-4">
        <Card className="glass h-full">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent className="h-[380px]">
            <div role="img" aria-label="Revenue overview chart" className="h-full">
              <ResponsiveContainer width="100%" height={360}>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Line
                    type="natural"
                    dataKey="revenue"
                    stroke="#a855f7"
                    strokeWidth={3}
                    dot={{ fill: '#a855f7', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pie Chart */}
      <div className="lg:col-span-3">
        <Card className="glass h-full">
          <CardHeader>
            <CardTitle>Orders Status</CardTitle>
          </CardHeader>
          <CardContent className="h-[380px] flex items-center justify-center">
            <div role="img" aria-label="Order status pie chart" className="h-full w-full">
              <ResponsiveContainer width="100%" height={360}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={90}
                    outerRadius={130}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>

          <div className="flex justify-center gap-6 pb-6">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }} />
                <span className="text-sm text-muted-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}