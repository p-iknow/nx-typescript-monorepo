import figma from "@figma/code-connect"
import { ScrollArea } from "./scroll-area"


figma.connect(ScrollArea, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18597-81811", {
  props: {},
  example: () => (
    <ScrollArea className="h-72 w-48 rounded-md border">
      Scrollable content goes here.
    </ScrollArea>
  ),
})
