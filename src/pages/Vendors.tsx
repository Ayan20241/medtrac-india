import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, Star, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const vendorData = [
  { 
    id: 1,
    name: "PharmaCo Ltd",
    rating: 4.8,
    deliveries: 324,
    onTime: 96,
    quality: 98,
    value: "₹45.2 Cr",
    status: "Active",
    compliance: 100
  },
  { 
    id: 2,
    name: "MediSupply Inc",
    rating: 4.6,
    deliveries: 287,
    onTime: 94,
    quality: 96,
    value: "₹38.7 Cr",
    status: "Active",
    compliance: 98
  },
  { 
    id: 3,
    name: "HealthCare Distributors",
    rating: 4.5,
    deliveries: 256,
    onTime: 91,
    quality: 95,
    value: "₹32.4 Cr",
    status: "Active",
    compliance: 97
  },
  { 
    id: 4,
    name: "National Pharma Co",
    rating: 4.3,
    deliveries: 198,
    onTime: 88,
    quality: 93,
    value: "₹28.9 Cr",
    status: "Under Review",
    compliance: 92
  },
  { 
    id: 5,
    name: "Global Med Solutions",
    rating: 4.7,
    deliveries: 312,
    onTime: 95,
    quality: 97,
    value: "₹41.6 Cr",
    status: "Active",
    compliance: 99
  },
];

const getPerformanceColor = (value: number) => {
  if (value >= 95) return "text-secondary";
  if (value >= 85) return "text-primary";
  if (value >= 75) return "text-warning";
  return "text-destructive";
};

export default function Vendors() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Vendor Management</h2>
        <p className="text-muted-foreground">Monitor vendor performance and compliance metrics</p>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-primary/10 p-3">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Vendors</p>
                <p className="text-2xl font-bold">247</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-secondary/10 p-3">
                <Star className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Rating</p>
                <p className="text-2xl font-bold">4.6</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-accent/10 p-3">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">On-Time Delivery</p>
                <p className="text-2xl font-bold">94.2%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vendor Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Vendor Performance Dashboard
          </CardTitle>
          <CardDescription>Comprehensive vendor metrics and compliance tracking</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendor Name</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Deliveries</TableHead>
                  <TableHead>On-Time %</TableHead>
                  <TableHead>Quality Score</TableHead>
                  <TableHead>Compliance</TableHead>
                  <TableHead>Total Value</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vendorData.map((vendor) => (
                  <TableRow key={vendor.id}>
                    <TableCell className="font-medium">{vendor.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-warning text-warning" />
                        <span className="font-medium">{vendor.rating}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{vendor.deliveries}</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-sm font-medium ${getPerformanceColor(vendor.onTime)}`}>
                            {vendor.onTime}%
                          </span>
                        </div>
                        <Progress value={vendor.onTime} className="h-1.5" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-sm font-medium ${getPerformanceColor(vendor.quality)}`}>
                            {vendor.quality}%
                          </span>
                        </div>
                        <Progress value={vendor.quality} className="h-1.5" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-sm font-medium ${getPerformanceColor(vendor.compliance)}`}>
                            {vendor.compliance}%
                          </span>
                        </div>
                        <Progress value={vendor.compliance} className="h-1.5" />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{vendor.value}</TableCell>
                    <TableCell>
                      <Badge variant={vendor.status === "Active" ? "default" : "secondary"}>
                        {vendor.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
