import { Badge } from '@repo/base-ui/components/badge'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@repo/base-ui/components/select'
import { Separator } from '@repo/base-ui/components/separator'

const products = [
  {
    id: 'PROD-001',
    name: 'Wireless Noise-Cancelling Headphones',
    price: 299_000,
    originalPrice: 350_000,
    category: 'Electronics',
    status: 'in-stock' as const,
    rating: 4.8,
    reviews: 234,
    image: 'headphones',
  },
  {
    id: 'PROD-002',
    name: 'Ergonomic Mechanical Keyboard',
    price: 189_000,
    originalPrice: null,
    category: 'Electronics',
    status: 'in-stock' as const,
    rating: 4.6,
    reviews: 167,
    image: 'keyboard',
  },
  {
    id: 'PROD-003',
    name: 'Ultrawide Curved Monitor 34"',
    price: 599_000,
    originalPrice: 699_000,
    category: 'Electronics',
    status: 'low-stock' as const,
    rating: 4.9,
    reviews: 89,
    image: 'monitor',
  },
  {
    id: 'PROD-004',
    name: 'Premium Leather Notebook Cover',
    price: 45_000,
    originalPrice: null,
    category: 'Accessories',
    status: 'in-stock' as const,
    rating: 4.3,
    reviews: 56,
    image: 'notebook',
  },
  {
    id: 'PROD-005',
    name: 'USB-C Multiport Hub',
    price: 79_000,
    originalPrice: 99_000,
    category: 'Electronics',
    status: 'out-of-stock' as const,
    rating: 4.5,
    reviews: 312,
    image: 'hub',
  },
  {
    id: 'PROD-006',
    name: 'Standing Desk Mat',
    price: 65_000,
    originalPrice: null,
    category: 'Furniture',
    status: 'in-stock' as const,
    rating: 4.1,
    reviews: 78,
    image: 'mat',
  },
]

const statusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  'in-stock': { label: 'In Stock', variant: 'default' },
  'low-stock': { label: 'Low Stock', variant: 'secondary' },
  'out-of-stock': { label: 'Out of Stock', variant: 'destructive' },
}

function formatPrice(price: number) {
  return `₩${price.toLocaleString()}`
}

export function ProductListScreen() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Products</h1>
        <p className="text-muted-foreground text-sm">Browse our collection of products.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Input placeholder="Search products..." className="w-full sm:w-64" />
        <Select defaultValue="all">
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="electronics">Electronics</SelectItem>
            <SelectItem value="accessories">Accessories</SelectItem>
            <SelectItem value="furniture">Furniture</SelectItem>
          </SelectContent>
        </Select>
        <Select defaultValue="newest">
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="price-asc">Price: Low → High</SelectItem>
            <SelectItem value="price-desc">Price: High → Low</SelectItem>
            <SelectItem value="rating">Top Rated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          const status = statusConfig[product.status]
          return (
            <Card key={product.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <CardTitle className="leading-snug">{product.name}</CardTitle>
                    <CardDescription>{product.category}</CardDescription>
                  </div>
                  <Badge variant={status.variant}>{status.label}</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="bg-muted flex h-32 items-center justify-center rounded-md">
                  <span className="text-muted-foreground text-xs uppercase tracking-widest">{product.image}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-muted-foreground text-sm line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
                <div className="text-muted-foreground flex items-center gap-1 text-xs">
                  <span>{'★'.repeat(Math.floor(product.rating))}</span>
                  <span>{product.rating}</span>
                  <span>·</span>
                  <span>{product.reviews} reviews</span>
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button
                  className="flex-1"
                  disabled={product.status === 'out-of-stock'}
                >
                  {product.status === 'out-of-stock' ? 'Sold Out' : 'Add to Cart'}
                </Button>
                <Button variant="outline" size="icon">♡</Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      <div className="text-muted-foreground flex items-center justify-between text-sm">
        <span>Showing {products.length} products</span>
        <Button variant="outline" size="sm">Load More</Button>
      </div>
    </div>
  )
}
