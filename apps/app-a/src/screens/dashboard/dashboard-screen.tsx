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
import { Badge } from '@repo/base-ui/components/badge'
import { Button } from '@repo/base-ui/components/button'
import { Progress } from '@repo/base-ui/components/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@repo/base-ui/components/tabs'
import { Separator } from '@repo/base-ui/components/separator'

const stats = [
  { title: 'Total Revenue', value: '$45,231.89', change: '+20.1%', description: 'from last month' },
  { title: 'Active Users', value: '2,350', change: '+180', description: 'from last month' },
  { title: 'Orders', value: '12,234', change: '+19%', description: 'from last month' },
  { title: 'Conversion Rate', value: '3.2%', change: '+0.4%', description: 'from last month' },
]

const recentOrders = [
  { id: 'ORD-7890', customer: 'Olivia Martin', email: 'olivia@example.com', amount: '$1,999.00', status: 'completed' },
  { id: 'ORD-7891', customer: 'Jackson Lee', email: 'jackson@example.com', amount: '$39.00', status: 'processing' },
  { id: 'ORD-7892', customer: 'Isabella Nguyen', email: 'isabella@example.com', amount: '$299.00', status: 'completed' },
  { id: 'ORD-7893', customer: 'William Kim', email: 'will@example.com', amount: '$99.00', status: 'pending' },
  { id: 'ORD-7894', customer: 'Sofia Davis', email: 'sofia@example.com', amount: '$2,500.00', status: 'completed' },
  { id: 'ORD-7895', customer: 'Liam Johnson', email: 'liam@example.com', amount: '$150.00', status: 'cancelled' },
]

const activities = [
  { action: 'New user registered', detail: 'olivia@example.com', time: '2 minutes ago' },
  { action: 'Order #7894 completed', detail: '$2,500.00', time: '15 minutes ago' },
  { action: 'Payment received', detail: 'Invoice #1234', time: '1 hour ago' },
  { action: 'New support ticket', detail: 'Ticket #567', time: '2 hours ago' },
  { action: 'Server update deployed', detail: 'v2.4.1', time: '3 hours ago' },
]

const statusVariant: Record<string, 'default' | 'secondary' | 'outline' | 'destructive'> = {
  completed: 'default',
  processing: 'secondary',
  pending: 'outline',
  cancelled: 'destructive',
}

export function DashboardScreen() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm">Welcome back. Here is an overview of your business.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} size="sm">
            <CardHeader>
              <CardDescription>{stat.title}</CardDescription>
              <CardTitle className="text-2xl">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-xs">
                <span className="text-emerald-600 font-medium">{stat.change}</span> {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Progress</CardTitle>
            <CardDescription>Monthly revenue target: $50,000</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Progress value={72}>
              <span className="text-sm font-medium">72%</span>
            </Progress>
            <p className="text-muted-foreground text-xs">$36,000 of $50,000 target reached</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
            <CardDescription>Performance metrics</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Avg. Order Value</span>
              <span className="font-medium">$245.00</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm">Refund Rate</span>
              <span className="font-medium">1.2%</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm">Active Subscriptions</span>
              <span className="font-medium">573</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="orders">
        <TabsList>
          <TabsTrigger value="orders">Recent Orders</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>A list of recent orders across all channels.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead className="hidden md:table-cell">Email</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.customer}</TableCell>
                      <TableCell className="text-muted-foreground hidden md:table-cell">{order.email}</TableCell>
                      <TableCell>
                        <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">{order.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest events and actions in your workspace.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                {activities.map((activity, i) => (
                  <div key={i} className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">{activity.action}</span>
                      <span className="text-muted-foreground text-xs">{activity.detail}</span>
                    </div>
                    <span className="text-muted-foreground shrink-0 text-xs">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-xs">Showing data for the last 30 days</p>
        <Button variant="outline" size="sm">View All Reports</Button>
      </div>
    </div>
  )
}
