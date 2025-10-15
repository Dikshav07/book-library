import { Navbar } from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Package, Calendar, DollarSign } from "lucide-react";

interface Order {
  id: string;
  date: string;
  status: "delivered" | "shipping" | "processing";
  total: number;
  items: {
    id: string;
    title: string;
    author: string;
    quantity: number;
    price: number;
    image: string;
  }[];
}

const Orders = () => {
  const mockOrders: Order[] = [
    {
      id: "ORD-2025-001",
      date: "2025-01-10",
      status: "delivered",
      total: 89.96,
      items: [
        {
          id: "1",
          title: "The Midnight Library",
          author: "Matt Haig",
          quantity: 1,
          price: 24.99,
          image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
        },
        {
          id: "2",
          title: "Atomic Habits",
          author: "James Clear",
          quantity: 2,
          price: 27.99,
          image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop",
        },
      ],
    },
    {
      id: "ORD-2025-002",
      date: "2025-01-05",
      status: "delivered",
      total: 52.98,
      items: [
        {
          id: "3",
          title: "Project Hail Mary",
          author: "Andy Weir",
          quantity: 1,
          price: 28.99,
          image: "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?w=400&h=600&fit=crop",
        },
        {
          id: "4",
          title: "The Psychology of Money",
          author: "Morgan Housel",
          quantity: 1,
          price: 22.99,
          image: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=600&fit=crop",
        },
      ],
    },
  ];

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "delivered":
        return "default";
      case "shipping":
        return "secondary";
      case "processing":
        return "outline";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartItemCount={0} />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Order History</h1>
          <p className="text-muted-foreground">Track and manage your orders</p>
        </div>

        <div className="space-y-6">
          {mockOrders.map((order) => (
            <Card key={order.id}>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="h-5 w-5 text-primary" />
                      Order {order.id}
                    </CardTitle>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(order.date).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <Badge variant={getStatusColor(order.status)} className="w-fit">
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Separator className="mb-4" />
                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-24 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.author}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-sm">Qty: {item.quantity}</span>
                          <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2 mt-6">
                  <Button variant="outline">View Details</Button>
                  <Button variant="outline">Download Invoice</Button>
                  {order.status === "delivered" && (
                    <Button variant="default">Buy Again</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {mockOrders.length === 0 && (
          <div className="text-center py-16">
            <Package className="h-24 w-24 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-2">No orders yet</h2>
            <p className="text-muted-foreground mb-6">Start shopping to see your orders here!</p>
            <Button onClick={() => window.location.href = "/catalog"}>Browse Catalog</Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
