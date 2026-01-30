import { Button } from '@repo/base-ui/components/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@repo/base-ui/components/card'
import { Input } from '@repo/base-ui/components/input'
import { Label } from '@repo/base-ui/components/label'
import { Separator } from '@repo/base-ui/components/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@repo/base-ui/components/select'
import { Badge } from '@repo/base-ui/components/badge'

const cartItems = [
  {
    id: 'PROD-001',
    name: 'Wireless Noise-Cancelling Headphones',
    price: 299_000,
    quantity: 1,
    image: 'headphones',
  },
  {
    id: 'PROD-003',
    name: 'Ultrawide Curved Monitor 34"',
    price: 599_000,
    quantity: 1,
    image: 'monitor',
  },
  {
    id: 'PROD-004',
    name: 'Premium Leather Notebook Cover',
    price: 45_000,
    quantity: 2,
    image: 'notebook',
  },
]

function formatPrice(price: number) {
  return `₩${price.toLocaleString()}`
}

export function CartScreen() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 3_000
  const discount = 30_000
  const total = subtotal + shipping - discount

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Shopping Cart</h1>
        <p className="text-muted-foreground text-sm">
          {cartItems.length} items in your cart.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          {cartItems.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex gap-4 pt-6">
                <div className="bg-muted flex h-24 w-24 shrink-0 items-center justify-center rounded-md">
                  <span className="text-muted-foreground text-xs uppercase tracking-widest">{item.image}</span>
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-muted-foreground text-xs">{item.id}</p>
                    </div>
                    <span className="font-bold">{formatPrice(item.price)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <Select defaultValue={String(item.quantity)}>
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button variant="ghost" size="sm">Remove</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span>{formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-sm text-emerald-600">
                <span>Discount</span>
                <span>-{formatPrice(discount)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
              <Button className="w-full">Proceed to Checkout</Button>
              <Button variant="outline" className="w-full">Continue Shopping</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Promo Code</CardTitle>
              <CardDescription>Apply a discount code to your order.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex gap-2">
                <Input placeholder="Enter code" className="flex-1" />
                <Button variant="outline">Apply</Button>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">WELCOME30K</Badge>
                <span className="text-muted-foreground text-xs">Applied — ₩30,000 off</span>
              </div>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardContent className="pt-4">
              <div className="flex flex-col gap-2 text-xs">
                <Label className="text-xs font-medium">Delivery Note</Label>
                <p className="text-muted-foreground">Free shipping on orders over ₩100,000</p>
                <p className="text-muted-foreground">Estimated delivery: 2–3 business days</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
