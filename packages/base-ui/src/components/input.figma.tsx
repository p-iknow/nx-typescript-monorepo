import figma from "@figma/code-connect"
import { Input } from "./input"


figma.connect(Input, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=65-533", {
  props: {},
  example: () => <Input placeholder="Enter text..." />,
})
