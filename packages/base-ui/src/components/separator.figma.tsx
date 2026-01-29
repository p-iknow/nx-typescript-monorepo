import figma from "@figma/code-connect"
import { Separator } from "./separator"


figma.connect(Separator, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=118-2690", {
  props: {},
  example: () => <Separator />,
})
