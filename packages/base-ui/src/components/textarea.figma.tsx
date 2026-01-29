import figma from "@figma/code-connect"
import { Textarea } from "./textarea"


figma.connect(Textarea, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=183-74", {
  props: {},
  example: () => <Textarea placeholder="Type your message here." />,
})
