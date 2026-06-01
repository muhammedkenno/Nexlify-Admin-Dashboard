import KpiCard from "@/components/(dashboard)/KpiCard";
import DashboardCharts from "@/components/(dashboard)/Charts";
import RecentOrders from "@/components/(dashboard)/RecentOrders";
import ActivityFeed from "@/components/(dashboard)/ActivityFeed";
import { DollarSign, Users, ShoppingCart, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section aria-labelledby="dashboard-heading">
        <div>
          <h1 id="dashboard-heading" className="text-4xl font-bold tracking-tight">
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">Welcome back, Muhammed Kenno</p>
        </div>
      </section>

      <section aria-labelledby="kpi-heading">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 id="kpi-heading" className="text-xl font-semibold">
              Key Performance Indicators
            </h2>
            <p className="text-sm text-muted-foreground mt-1">Overview of the latest business metrics</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-4">
          <KpiCard title="Total Revenue" value="$48,392" change={12.5} icon={DollarSign} />
          <KpiCard title="Total Users" value="2,841" change={8.2} icon={Users} />
          <KpiCard title="Orders Today" value="184" change={-3.1} icon={ShoppingCart} />
          <KpiCard title="Conversion Rate" value="3.24%" change={15.8} icon={TrendingUp} />
        </div>
      </section>

      {/* Charts */}
      <DashboardCharts />

      <section aria-labelledby="activity-heading">
        <div className="mb-4">
          <h2 id="activity-heading" className="text-xl font-semibold">
            Activity & Orders
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Latest activity feed and recent order summaries</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
          <div className="lg:col-span-4">
            <RecentOrders />
          </div>
          <div className="lg:col-span-3">
            <ActivityFeed />
          </div>
        </div>
      </section>
    </div>
  );
}