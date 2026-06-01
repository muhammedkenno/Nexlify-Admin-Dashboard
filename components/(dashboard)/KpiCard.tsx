import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface KpiCardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
}

export default function KpiCard({ title, value, change, icon: Icon }: KpiCardProps) {
  const isPositive = change > 0;

  return (
    <Card className="glass">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold tracking-tight">{value}</div>
        <p className={`text-xs flex items-center gap-1 mt-1 ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
          <span aria-hidden="true">{isPositive ? '↑' : '↓'}</span>
          {Math.abs(change)}%
          <span className="sr-only">
            {isPositive ? ' زيادة ' : ' انخفاض '} في الأداء مقارنة بالشهر الماضي
          </span>
        </p>
      </CardContent>
    </Card>
  );
}


