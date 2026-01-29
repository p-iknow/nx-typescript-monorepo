import figma from "@figma/code-connect"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "./tooltip"
import { Button } from "./button"


figma.connect(Tooltip, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=17103-809", {
  props: {},
  example: () => (
    <Tooltip>
      <TooltipTrigger>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipContent>Tooltip content</TooltipContent>
    </Tooltip>
  ),
})
