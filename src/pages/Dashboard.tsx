import { AlertCircle, Package, TrendingUp, Truck, CheckCircle } from "lucide-react";
import StatCard from "@/components/StatCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const stockData = [
  { name: "Jan", stock: 4000, consumed: 2400 },
  { name: "Feb", stock: 3000, consumed: 1398 },
  { name: "Mar", stock: 2000, consumed: 9800 },
  { name: "Apr", stock: 2780, consumed: 3908 },
  { name: "May", stock: 1890, consumed: 4800 },
  { name: "Jun", stock: 2390, consumed: 3800 },
];

const criticalItems = [
  { name: "Paracetamol 500mg", current: 1200, required: 5000, facility: "AIIMS Delhi" },
  { name: "Amoxicillin 250mg", current: 800, required: 3000, facility: "Safdarjung Hospital" },
  { name: "Metformin 500mg", current: 2500, required: 8000, facility: "RML Hospital" },
];

const recentShipments = [
  { id: "SH-2025-001", vendor: "PharmaCo Ltd", status: "In Transit", eta: "2 days", items: 45 },
  { id: "SH-2025-002", vendor: "MediSupply Inc", status: "Delivered", eta: "Today", items: 32 },
  { id: "SH-2025-003", vendor: "HealthCare Dist", status: "Processing", eta: "5 days", items: 28 },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">National Dashboard</h2>
        <p className="text-muted-foreground">Real-time overview of drug inventory and supply chain across India</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Facilities"
          value="12,547"
          icon={Package}
          trend={{ value: 12, isPositive: true }}
          variant="default"
        />
        <StatCard
          title="Stock Availability"
          value="94.2%"
          icon={CheckCircle}
          trend={{ value: 5.2, isPositive: true }}
          variant="success"
        />
        <StatCard
          title="Critical Items"
          value="23"
          icon={AlertCircle}
          trend={{ value: -8, isPositive: false }}
          variant="warning"
        />
        <StatCard
          title="Active Shipments"
          value="156"
          icon={Truck}
          trend={{ value: 15, isPositive: true }}
          variant="default"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Stock vs Consumption Trends</CardTitle>
            <CardDescription>Last 6 months overview</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stockData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }} 
                />
                <Bar dataKey="stock" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                <Bar dataKey="consumed" fill="hsl(var(--secondary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Demand Forecast</CardTitle>
            <CardDescription>Predicted consumption for next quarter</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={stockData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }} 
                />
                <Line type="monotone" dataKey="consumed" stroke="hsl(var(--primary))" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Critical Items & Recent Shipments */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-warning" />
              Critical Stock Alerts
            </CardTitle>
            <CardDescription>Items requiring immediate attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {criticalItems.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-card-foreground">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.facility}</p>
                  </div>
                  <Badge variant="destructive">Low</Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Stock Level</span>
                    <span className="font-medium">
                      {item.current} / {item.required} units
                    </span>
                  </div>
                  <Progress value={(item.current / item.required) * 100} className="h-2" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-primary" />
              Recent Shipments
            </CardTitle>
            <CardDescription>Latest supply chain activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentShipments.map((shipment) => (
              <div key={shipment.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0">
                <div className="space-y-1">
                  <p className="font-medium text-card-foreground">{shipment.id}</p>
                  <p className="text-sm text-muted-foreground">{shipment.vendor}</p>
                  <p className="text-xs text-muted-foreground">{shipment.items} items • ETA: {shipment.eta}</p>
                </div>
                <Badge
                  variant={
                    shipment.status === "Delivered"
                      ? "default"
                      : shipment.status === "In Transit"
                      ? "secondary"
                      : "outline"
                  }
                >
                  {shipment.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
