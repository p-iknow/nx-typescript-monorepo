import figma from "@figma/code-connect"
import { Badge } from "./badge"


figma.connect(Badge, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=26-169", {
  props: {
    children: figma.string("Badge Text"),
  },
  example: (props) => <Badge>{props.children}</Badge>,
})
