import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DashboardCharts from "@/components/(dashboard)/Charts";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Advanced Analytics</h1>
        <p className="text-muted-foreground">Deep insights into your business performance</p>
      </div>

      <DashboardCharts />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass">
          <CardHeader>
            <CardTitle>Top Performing Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 pt-4">
              {["Wireless Headphones", "MacBook Pro M3", "Smart Watch Ultra"].map((product, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span>{product}</span>
                  <span className="text-emerald-500 font-medium">+{42 - i * 8}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle>Monthly Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-5xl font-bold text-emerald-500">+28.4%</div>
            <p className="text-muted-foreground mt-2">Compared to last month</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}