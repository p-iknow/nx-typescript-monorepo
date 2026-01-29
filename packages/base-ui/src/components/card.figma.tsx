import figma from "@figma/code-connect"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./card"


figma.connect(Card, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=17845-14104", {
  props: {},
  example: () => (
    <Card>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
      </CardHeader>
      <CardContent>Content goes here</CardContent>
      <CardFooter>Footer</CardFooter>
    </Card>
  ),
})
