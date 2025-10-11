import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, LineChart, PieChart, Pie, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from "recharts";
import { BarChart3, TrendingUp, Package, AlertCircle } from "lucide-react";

const consumptionData = [
  { month: "Jul", analgesics: 4200, antibiotics: 3800, antidiabetics: 2900, antihypertensives: 3100 },
  { month: "Aug", analgesics: 4500, antibiotics: 4100, antidiabetics: 3200, antihypertensives: 3300 },
  { month: "Sep", analgesics: 4100, antibiotics: 3900, antidiabetics: 3100, antihypertensives: 3400 },
  { month: "Oct", analgesics: 4800, antibiotics: 4300, antidiabetics: 3500, antihypertensives: 3600 },
  { month: "Nov", analgesics: 5100, antibiotics: 4600, antidiabetics: 3800, antihypertensives: 3900 },
  { month: "Dec", analgesics: 5400, antibiotics: 4900, antidiabetics: 4100, antihypertensives: 4200 },
];

const categoryDistribution = [
  { name: "Analgesics", value: 28, color: "hsl(var(--chart-1))" },
  { name: "Antibiotics", value: 24, color: "hsl(var(--chart-2))" },
  { name: "Antidiabetics", value: 18, color: "hsl(var(--chart-3))" },
  { name: "Antihypertensives", value: 16, color: "hsl(var(--chart-4))" },
  { name: "Others", value: 14, color: "hsl(var(--chart-5))" },
];

const forecastData = [
  { month: "Jan", actual: 5400, forecast: 5600 },
  { month: "Feb", actual: 5200, forecast: 5800 },
  { month: "Mar", actual: null, forecast: 6000 },
  { month: "Apr", actual: null, forecast: 6200 },
  { month: "May", actual: null, forecast: 6400 },
  { month: "Jun", actual: null, forecast: 6600 },
];

const facilityConsumption = [
  { facility: "AIIMS Delhi", consumption: 8500 },
  { facility: "Safdarjung", consumption: 7200 },
  { facility: "RML Hospital", consumption: 6800 },
  { facility: "GMC Mumbai", consumption: 7500 },
  { facility: "CMC Vellore", consumption: 6200 },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Analytics & Reports</h2>
        <p className="text-muted-foreground">Data-driven insights for strategic planning and decision making</p>
      </div>

      {/* Key Insights */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-primary/10 p-3">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Growth Rate</p>
                <p className="text-2xl font-bold">+12.4%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-secondary/10 p-3">
                <Package className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Inventory Turnover</p>
                <p className="text-2xl font-bold">8.2x</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-accent/10 p-3">
                <BarChart3 className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Cost Savings</p>
                <p className="text-2xl font-bold">₹2.4 Cr</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-warning/10 p-3">
                <AlertCircle className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Wastage Reduced</p>
                <p className="text-2xl font-bold">-18%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Consumption Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Drug Consumption Trends</CardTitle>
            <CardDescription>Category-wise consumption over last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={consumptionData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }} 
                />
                <Legend />
                <Line type="monotone" dataKey="analgesics" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                <Line type="monotone" dataKey="antibiotics" stroke="hsl(var(--chart-2))" strokeWidth={2} />
                <Line type="monotone" dataKey="antidiabetics" stroke="hsl(var(--chart-3))" strokeWidth={2} />
                <Line type="monotone" dataKey="antihypertensives" stroke="hsl(var(--chart-4))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Drug Category Distribution</CardTitle>
            <CardDescription>Current inventory breakdown by category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Demand Forecast */}
        <Card>
          <CardHeader>
            <CardTitle>Demand Forecast Model</CardTitle>
            <CardDescription>Predictive analysis for next 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }} 
                />
                <Legend />
                <Line type="monotone" dataKey="actual" stroke="hsl(var(--primary))" strokeWidth={2} />
                <Line 
                  type="monotone" 
                  dataKey="forecast" 
                  stroke="hsl(var(--secondary))" 
                  strokeWidth={2} 
                  strokeDasharray="5 5" 
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Facilities */}
        <Card>
          <CardHeader>
            <CardTitle>Top Consuming Facilities</CardTitle>
            <CardDescription>Monthly drug consumption by facility</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={facilityConsumption} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis type="number" className="text-xs" />
                <YAxis dataKey="facility" type="category" width={100} className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)"
                  }} 
                />
                <Bar dataKey="consumption" fill="hsl(var(--primary))" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
