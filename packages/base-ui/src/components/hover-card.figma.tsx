import figma from "@figma/code-connect"
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "./hover-card"


figma.connect(HoverCard, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=216-3141", {
  props: {},
  example: () => (
    <HoverCard>
      <HoverCardTrigger>Hover me</HoverCardTrigger>
      <HoverCardContent>Hover card content goes here.</HoverCardContent>
    </HoverCard>
  ),
})
