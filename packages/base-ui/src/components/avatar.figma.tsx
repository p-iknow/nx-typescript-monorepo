import figma from "@figma/code-connect"
import { Avatar, AvatarImage, AvatarFallback } from "./avatar"


figma.connect(Avatar, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=17100-29935", {
  props: {
    fallbackText: figma.string("Fallback Text"),
  },
  example: (props) => (
    <Avatar>
      <AvatarImage src="/avatar.png" alt="Avatar" />
      <AvatarFallback>{props.fallbackText}</AvatarFallback>
    </Avatar>
  ),
})
