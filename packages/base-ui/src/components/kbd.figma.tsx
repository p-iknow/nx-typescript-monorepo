import figma from "@figma/code-connect"
import { Kbd } from "./kbd"


figma.connect(Kbd, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18665-781", {
  props: {},
  example: () => <Kbd>⌘K</Kbd>,
})
