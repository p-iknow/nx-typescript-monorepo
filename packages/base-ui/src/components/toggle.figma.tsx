import figma from "@figma/code-connect"
import { Toggle } from "./toggle"


figma.connect(Toggle, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=124-27", {
  props: {},
  example: () => <Toggle>Toggle</Toggle>,
})
