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
import { Textarea } from '@repo/base-ui/components/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@repo/base-ui/components/select'
import { Checkbox } from '@repo/base-ui/components/checkbox'
import { RadioGroup, RadioGroupItem } from '@repo/base-ui/components/radio-group'
import { Switch } from '@repo/base-ui/components/switch'
import { Button } from '@repo/base-ui/components/button'
import { Separator } from '@repo/base-ui/components/separator'

export function FormScreen() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Forms</h1>
        <p className="text-muted-foreground text-sm">Example form patterns using base-ui components.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>Update your personal details and public profile.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="first-name">First name</Label>
                <Input id="first-name" placeholder="Olivia" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="last-name">Last name</Label>
                <Input id="last-name" placeholder="Martin" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="olivia@example.com" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" placeholder="Tell us about yourself..." />
              <p className="text-muted-foreground text-xs">Brief description for your profile. Max 160 characters.</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button>Save Profile</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>Customize your application experience.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <Label>Language</Label>
              <Select defaultValue="en">
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ko">한국어</SelectItem>
                  <SelectItem value="ja">日本語</SelectItem>
                  <SelectItem value="zh">中文</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div className="flex flex-col gap-3">
              <Label>Theme</Label>
              <RadioGroup defaultValue="system" className="gap-3">
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="light" id="theme-light" />
                  <Label htmlFor="theme-light" className="font-normal">Light</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="dark" id="theme-dark" />
                  <Label htmlFor="theme-dark" className="font-normal">Dark</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="system" id="theme-system" />
                  <Label htmlFor="theme-system" className="font-normal">System</Label>
                </div>
              </RadioGroup>
            </div>

            <Separator />

            <div className="flex flex-col gap-4">
              <Label>Notifications</Label>
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">Email notifications</span>
                  <span className="text-muted-foreground text-xs">Receive emails about account activity.</span>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">Push notifications</span>
                  <span className="text-muted-foreground text-xs">Receive push notifications on your device.</span>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">SMS alerts</span>
                  <span className="text-muted-foreground text-xs">Get important alerts via text message.</span>
                </div>
                <Switch />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button>Save Preferences</Button>
          </CardFooter>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Review and accept the terms to complete your setup.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <Checkbox id="terms" />
              <div className="flex flex-col gap-0.5">
                <Label htmlFor="terms" className="font-normal">Accept terms and conditions</Label>
                <p className="text-muted-foreground text-xs">
                  You agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Checkbox id="marketing" />
              <div className="flex flex-col gap-0.5">
                <Label htmlFor="marketing" className="font-normal">Marketing communications</Label>
                <p className="text-muted-foreground text-xs">
                  Receive emails about new features, tips, and updates.
                </p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex gap-2">
            <Button>Create Account</Button>
            <Button variant="outline">Cancel</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
