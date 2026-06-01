"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const products = [
  { id: "P001", name: "Wireless Headphones Pro", price: 129, stock: 45, status: "In Stock" },
  { id: "P002", name: "MacBook Pro M3 16\"", price: 2499, stock: 12, status: "Low Stock" },
  { id: "P003", name: "Smart Watch Ultra", price: 399, stock: 78, status: "In Stock" },
  { id: "P004", name: "Mechanical Keyboard", price: 89, stock: 0, status: "Out of Stock" },
];

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground">Manage your store inventory</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Product
        </Button>
      </div>

      <Card className="glass">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Inventory ({products.length})</CardTitle>
            <div className="relative w-80">
              <Search className="absolute left-3 top-3 text-muted-foreground" size={18} />
              <Input placeholder="Search products..." className="pl-10" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4">Product</th>
                  <th className="text-left py-4 px-4">Price</th>
                  <th className="text-left py-4 px-4">Stock</th>
                  <th className="text-left py-4 px-4">Status</th>
                  <th className="text-right py-4 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                    <td className="py-4 px-4 font-medium">{product.name}</td>
                    <td className="py-4 px-4">${product.price}</td>
                    <td className="py-4 px-4">{product.stock}</td>
                    <td className="py-4 px-4">
                      <Badge
                        variant={product.status === "In Stock" ? "default" : product.status === "Low Stock" ? "secondary" : "destructive"}
                      >
                        {product.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Button variant="outline" size="sm">Edit</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}