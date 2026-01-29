import figma from "@figma/code-connect"
import { Switch } from "./switch"


figma.connect(Switch, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=60-450", {
  props: {},
  example: () => <Switch />,
})
