import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Package } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const inventoryData = [
  { id: 1, name: "Paracetamol 500mg", category: "Analgesics", stock: 45000, minStock: 20000, maxStock: 60000, expiry: "2026-03-15", facility: "National Warehouse", batch: "PCM-2024-001" },
  { id: 2, name: "Amoxicillin 250mg", category: "Antibiotics", stock: 12000, minStock: 15000, maxStock: 30000, expiry: "2025-12-20", facility: "State Warehouse - Delhi", batch: "AMX-2024-042" },
  { id: 3, name: "Metformin 500mg", category: "Antidiabetics", stock: 28000, minStock: 25000, maxStock: 50000, expiry: "2026-08-30", facility: "District Hospital - Mumbai", batch: "MET-2024-015" },
  { id: 4, name: "Amlodipine 5mg", category: "Antihypertensives", stock: 8500, minStock: 10000, maxStock: 25000, expiry: "2025-11-10", facility: "CHC - Bangalore", batch: "AML-2024-028" },
  { id: 5, name: "Insulin (Human) 100IU", category: "Hormones", stock: 5200, minStock: 5000, maxStock: 15000, expiry: "2025-09-25", facility: "PHC - Chennai", batch: "INS-2024-007" },
  { id: 6, name: "Azithromycin 500mg", category: "Antibiotics", stock: 18500, minStock: 12000, maxStock: 28000, expiry: "2026-01-18", facility: "National Warehouse", batch: "AZI-2024-053" },
];

export default function Inventory() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const getStockStatus = (current: number, min: number, max: number) => {
    const percentage = (current / max) * 100;
    if (current < min) return { label: "Critical", variant: "destructive" as const, color: "text-destructive" };
    if (percentage < 40) return { label: "Low", variant: "default" as const, color: "text-warning" };
    if (percentage > 80) return { label: "Optimal", variant: "default" as const, color: "text-secondary" };
    return { label: "Normal", variant: "secondary" as const, color: "text-primary" };
  };

  const filteredData = inventoryData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                         item.facility.toLowerCase().includes(search.toLowerCase());
    if (filter === "all") return matchesSearch;
    
    const status = getStockStatus(item.stock, item.minStock, item.maxStock);
    return matchesSearch && status.label.toLowerCase() === filter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Inventory Management</h2>
        <p className="text-muted-foreground">Monitor stock levels across all facilities</p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Drug Inventory
          </CardTitle>
          <CardDescription>Real-time stock information and expiry tracking</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by drug name or facility..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Items</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="low">Low Stock</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="optimal">Optimal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Drug Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Stock Level</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Facility</TableHead>
                  <TableHead>Batch</TableHead>
                  <TableHead>Expiry</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((item) => {
                  const status = getStockStatus(item.stock, item.minStock, item.maxStock);
                  const stockPercentage = (item.stock / item.maxStock) * 100;
                  
                  return (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell className="text-muted-foreground">{item.category}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{item.stock.toLocaleString()}</span>
                            <span className="text-xs text-muted-foreground">/ {item.maxStock.toLocaleString()}</span>
                          </div>
                          <Progress value={stockPercentage} className="h-1.5" />
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={status.variant} className={status.color}>
                          {status.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{item.facility}</TableCell>
                      <TableCell className="text-sm font-mono">{item.batch}</TableCell>
                      <TableCell className="text-sm">{item.expiry}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
