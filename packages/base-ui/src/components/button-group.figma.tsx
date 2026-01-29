import figma from "@figma/code-connect"
import { ButtonGroup } from "./button-group"
import { Button } from "./button"


figma.connect(ButtonGroup, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18672-224279", {
  props: {},
  example: () => (
    <ButtonGroup>
      <Button variant="outline">Left</Button>
      <Button variant="outline">Center</Button>
      <Button variant="outline">Right</Button>
    </ButtonGroup>
  ),
})
