import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Truck, Package, MapPin, Clock } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const shipmentData = [
  { 
    id: "SH-2025-001", 
    vendor: "PharmaCo Ltd", 
    origin: "Mumbai Warehouse", 
    destination: "AIIMS Delhi",
    status: "In Transit",
    progress: 65,
    items: 45,
    value: "₹12,45,000",
    dispatched: "2025-01-08",
    eta: "2025-01-12"
  },
  { 
    id: "SH-2025-002", 
    vendor: "MediSupply Inc", 
    origin: "Chennai Distribution", 
    destination: "GMC Bangalore",
    status: "Delivered",
    progress: 100,
    items: 32,
    value: "₹8,75,000",
    dispatched: "2025-01-05",
    eta: "2025-01-10"
  },
  { 
    id: "SH-2025-003", 
    vendor: "HealthCare Distributors", 
    origin: "Kolkata Central", 
    destination: "District Hospital Patna",
    status: "Processing",
    progress: 25,
    items: 28,
    value: "₹6,20,000",
    dispatched: "2025-01-09",
    eta: "2025-01-15"
  },
  { 
    id: "SH-2025-004", 
    vendor: "National Pharma Co", 
    origin: "Delhi Hub", 
    destination: "CHC Jaipur",
    status: "Quality Check",
    progress: 45,
    items: 18,
    value: "₹4,15,000",
    dispatched: "2025-01-07",
    eta: "2025-01-13"
  },
];

const getStatusVariant = (status: string) => {
  switch (status) {
    case "Delivered":
      return "default";
    case "In Transit":
      return "secondary";
    case "Processing":
      return "outline";
    case "Quality Check":
      return "outline";
    default:
      return "outline";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "Delivered":
      return "bg-secondary";
    case "In Transit":
      return "bg-primary";
    case "Processing":
      return "bg-warning";
    case "Quality Check":
      return "bg-accent";
    default:
      return "bg-muted";
  }
};

export default function SupplyChain() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Supply Chain Tracking</h2>
        <p className="text-muted-foreground">End-to-end visibility of drug shipments and deliveries</p>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-primary/10 p-3">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Shipments</p>
                <p className="text-2xl font-bold">156</p>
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
                <p className="text-sm font-medium text-muted-foreground">Delivered Today</p>
                <p className="text-2xl font-bold">28</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-warning/10 p-3">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Approval</p>
                <p className="text-2xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Shipment Tracking */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            Active Shipments
          </CardTitle>
          <CardDescription>Real-time tracking of drug deliveries across the supply chain</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {shipmentData.map((shipment) => (
              <Card key={shipment.id} className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{shipment.id}</h3>
                          <Badge variant={getStatusVariant(shipment.status)}>{shipment.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{shipment.vendor}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-foreground">{shipment.value}</p>
                        <p className="text-sm text-muted-foreground">{shipment.items} items</p>
                      </div>
                    </div>

                    {/* Route */}
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">From: {shipment.origin}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">To: {shipment.destination}</span>
                        </div>
                      </div>
                      <div className="text-right text-sm">
                        <p className="text-muted-foreground">Dispatched: {shipment.dispatched}</p>
                        <p className="font-medium">ETA: {shipment.eta}</p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{shipment.progress}%</span>
                      </div>
                      <div className="relative h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full transition-all ${getStatusColor(shipment.status)}`}
                          style={{ width: `${shipment.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
