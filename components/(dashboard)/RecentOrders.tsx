"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const orders = [
  { id: "ORD-7281", customer: "Omar Al-Sayed", amount: "$129.00", status: "Completed", date: "2 min ago" },
  { id: "ORD-7280", customer: "Sara Ahmed", amount: "$89.50", status: "Pending", date: "15 min ago" },
  { id: "ORD-7279", customer: "Mohammed Khalid", amount: "$245.00", status: "Completed", date: "1 hour ago" },
  { id: "ORD-7278", customer: "Nour Hassan", amount: "$45.99", status: "Cancelled", date: "3 hours ago" },
];

export default function RecentOrders() {
  return (
    <Card className="glass">
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-muted-foreground">
            <caption className="sr-only">Recent customer orders and status</caption>
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted-foreground">
                <th scope="col" className="px-4 py-3">Order</th>
                <th scope="col" className="px-4 py-3">Customer</th>
                <th scope="col" className="px-4 py-3">Amount</th>
                <th scope="col" className="px-4 py-3">Status</th>
                <th scope="col" className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                  <td className="px-4 py-4 font-medium text-foreground">{order.id}</td>
                  <td className="px-4 py-4">{order.customer}</td>
                  <td className="px-4 py-4 font-semibold text-foreground">{order.amount}</td>
                  <td className="px-4 py-4">
                    <Badge
                      variant={
                        order.status === "Completed"
                          ? "default"
                          : order.status === "Pending"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {order.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-4 text-xs text-muted-foreground">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}