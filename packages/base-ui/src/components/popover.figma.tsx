import figma from "@figma/code-connect"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "./popover"
import { Button } from "./button"


figma.connect(Popover, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=195-1621", {
  props: {},
  example: () => (
    <Popover>
      <PopoverTrigger>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent>Popover content goes here.</PopoverContent>
    </Popover>
  ),
})
