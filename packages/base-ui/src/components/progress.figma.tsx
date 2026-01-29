import figma from "@figma/code-connect"
import { Progress } from "./progress"


figma.connect(Progress, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=296-4740", {
  props: {},
  example: () => <Progress value={33} />,
})
