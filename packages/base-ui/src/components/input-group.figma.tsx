import figma from "@figma/code-connect"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "./input-group"


figma.connect(InputGroup, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18672-226415", {
  props: {},
  example: () => (
    <InputGroup>
      <InputGroupAddon>@</InputGroupAddon>
      <InputGroupInput placeholder="username" />
    </InputGroup>
  ),
})
