import { Badge } from '@repo/base-ui/components/badge'
import { Button } from '@repo/base-ui/components/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@repo/base-ui/components/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@repo/base-ui/components/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@repo/base-ui/components/tabs'

const orders = [
  {
    id: 'ORD-20240115',
    date: '2024-01-15',
    items: [
      { name: 'Wireless Headphones', quantity: 1, price: 299_000 },
      { name: 'USB-C Hub', quantity: 1, price: 79_000 },
    ],
    status: 'delivered' as const,
    total: 378_000,
  },
  {
    id: 'ORD-20240203',
    date: '2024-02-03',
    items: [
      { name: 'Ultrawide Monitor 34"', quantity: 1, price: 599_000 },
    ],
    status: 'shipped' as const,
    total: 599_000,
  },
  {
    id: 'ORD-20240218',
    date: '2024-02-18',
    items: [
      { name: 'Leather Notebook Cover', quantity: 2, price: 45_000 },
      { name: 'Standing Desk Mat', quantity: 1, price: 65_000 },
    ],
    status: 'processing' as const,
    total: 155_000,
  },
  {
    id: 'ORD-20240220',
    date: '2024-02-20',
    items: [
      { name: 'Mechanical Keyboard', quantity: 1, price: 189_000 },
    ],
    status: 'cancelled' as const,
    total: 189_000,
  },
]

const statusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' | 'destructive' }> = {
  delivered: { label: 'Delivered', variant: 'default' },
  shipped: { label: 'Shipped', variant: 'secondary' },
  processing: { label: 'Processing', variant: 'outline' },
  cancelled: { label: 'Cancelled', variant: 'destructive' },
}

function formatPrice(price: number) {
  return `₩${price.toLocaleString()}`
}

const summaryStats = {
  totalOrders: orders.length,
  totalSpent: orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0),
  delivered: orders.filter((o) => o.status === 'delivered').length,
  inProgress: orders.filter((o) => o.status === 'shipped' || o.status === 'processing').length,
}

export function OrderHistoryScreen() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Order History</h1>
        <p className="text-muted-foreground text-sm">View and track all your past orders.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card size="sm">
          <CardHeader>
            <CardDescription>Total Orders</CardDescription>
            <CardTitle className="text-2xl">{summaryStats.totalOrders}</CardTitle>
          </CardHeader>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardDescription>Total Spent</CardDescription>
            <CardTitle className="text-2xl">{formatPrice(summaryStats.totalSpent)}</CardTitle>
          </CardHeader>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardDescription>Delivered</CardDescription>
            <CardTitle className="text-2xl">{summaryStats.delivered}</CardTitle>
          </CardHeader>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardDescription>In Progress</CardDescription>
            <CardTitle className="text-2xl">{summaryStats.inProgress}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <OrderTable orders={orders} />
        </TabsContent>
        <TabsContent value="active">
          <OrderTable orders={orders.filter((o) => o.status === 'shipped' || o.status === 'processing')} />
        </TabsContent>
        <TabsContent value="completed">
          <OrderTable orders={orders.filter((o) => o.status === 'delivered')} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

type Order = {
  id: string
  date: string
  items: { name: string; quantity: number; price: number }[]
  status: 'delivered' | 'shipped' | 'processing' | 'cancelled'
  total: number
}

function OrderTable({ orders: displayOrders }: { orders: Order[] }) {
  if (displayOrders.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <p className="text-muted-foreground text-sm">No orders found.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Orders</CardTitle>
        <CardDescription>{displayOrders.length} order{displayOrders.length !== 1 ? 's' : ''}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayOrders.map((order) => {
              const status = statusConfig[order.status]
              return (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell className="text-muted-foreground">{order.date}</TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-0.5">
                      {order.items.map((item, i) => (
                        <span key={i} className="text-xs">
                          {item.name} × {item.quantity}
                        </span>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">{formatPrice(order.total)}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">Details</Button>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
