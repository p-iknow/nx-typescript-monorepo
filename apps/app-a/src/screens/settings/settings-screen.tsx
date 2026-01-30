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
import { Button } from '@repo/base-ui/components/button'
import { Switch } from '@repo/base-ui/components/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@repo/base-ui/components/select'
import { Separator } from '@repo/base-ui/components/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@repo/base-ui/components/tabs'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@repo/base-ui/components/accordion'
import { Badge } from '@repo/base-ui/components/badge'
import { Progress } from '@repo/base-ui/components/progress'

const notificationSettings = [
  {
    id: 'email-notif',
    title: 'Email Notifications',
    description: 'Receive email updates about your account activity.',
    defaultChecked: true,
  },
  {
    id: 'push-notif',
    title: 'Push Notifications',
    description: 'Get instant notifications on your device.',
    defaultChecked: true,
  },
  {
    id: 'weekly-digest',
    title: 'Weekly Digest',
    description: 'A weekly summary of your activity and insights.',
    defaultChecked: false,
  },
  {
    id: 'marketing',
    title: 'Marketing Emails',
    description: 'News about product updates, tips, and new features.',
    defaultChecked: false,
  },
]

const sessions = [
  { device: 'MacBook Pro — Chrome', location: 'Seoul, KR', lastActive: 'Active now' },
  { device: 'iPhone 15 — Safari', location: 'Seoul, KR', lastActive: '2 hours ago' },
  { device: 'Windows PC — Firefox', location: 'Tokyo, JP', lastActive: '3 days ago' },
]

export function SettingsScreen() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your account settings and preferences.</p>
      </div>

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
              <CardDescription>Manage your public profile information.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="settings-name">Display Name</Label>
                  <Input id="settings-name" defaultValue="Olivia Martin" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="settings-email">Email</Label>
                  <Input id="settings-email" type="email" defaultValue="olivia@example.com" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Timezone</Label>
                <Select defaultValue="asia-seoul">
                  <SelectTrigger className="w-full sm:w-64">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="us-pacific">Pacific Time (US)</SelectItem>
                    <SelectItem value="us-eastern">Eastern Time (US)</SelectItem>
                    <SelectItem value="europe-london">London (GMT)</SelectItem>
                    <SelectItem value="asia-tokyo">Tokyo (JST)</SelectItem>
                    <SelectItem value="asia-seoul">Seoul (KST)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Choose what notifications you want to receive.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-1">
              {notificationSettings.map((setting, i) => (
                <div key={setting.id}>
                  <div className="flex items-center justify-between py-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">{setting.title}</span>
                      <span className="text-muted-foreground text-xs">{setting.description}</span>
                    </div>
                    <Switch defaultChecked={setting.defaultChecked} />
                  </div>
                  {i < notificationSettings.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button>Save Preferences</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
              <CardDescription>Manage your account security settings.</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion>
                <AccordionItem>
                  <AccordionTrigger>Change Password</AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-4 pb-2">
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input id="current-password" type="password" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <Input id="confirm-password" type="password" />
                      </div>
                      <Button className="w-fit">Update Password</Button>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem>
                  <AccordionTrigger>Two-Factor Authentication</AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-3 pb-2">
                      <p className="text-muted-foreground text-sm">
                        Add an extra layer of security to your account by enabling two-factor authentication.
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-medium">Authenticator App</span>
                          <span className="text-muted-foreground text-xs">Use an authenticator app to generate codes.</span>
                        </div>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-medium">SMS Verification</span>
                          <span className="text-muted-foreground text-xs">Receive codes via text message.</span>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem>
                  <AccordionTrigger>Active Sessions</AccordionTrigger>
                  <AccordionContent>
                    <div className="flex flex-col gap-3 pb-2">
                      {sessions.map((session, i) => (
                        <div key={i} className="flex items-center justify-between">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-sm font-medium">{session.device}</span>
                            <span className="text-muted-foreground text-xs">{session.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground text-xs">{session.lastActive}</span>
                            {i > 0 && (
                              <Button variant="outline" size="xs">Revoke</Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing">
          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CardTitle>Current Plan</CardTitle>
                  <Badge variant="secondary">Pro</Badge>
                </div>
                <CardDescription>You are currently on the Pro plan, billed monthly.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Monthly cost</span>
                  <span className="text-lg font-bold">$29/mo</span>
                </div>
                <Separator />
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">API Calls</span>
                    <span className="text-muted-foreground text-sm">8,432 / 10,000</span>
                  </div>
                  <Progress value={84} />
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Storage</span>
                    <span className="text-muted-foreground text-sm">3.2 GB / 5 GB</span>
                  </div>
                  <Progress value={64} />
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Team Members</span>
                    <span className="text-muted-foreground text-sm">4 / 10</span>
                  </div>
                  <Progress value={40} />
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button>Upgrade to Enterprise</Button>
                <Button variant="outline">Manage Billing</Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
