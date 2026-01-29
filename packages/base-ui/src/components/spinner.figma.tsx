import figma from "@figma/code-connect"
import { Spinner } from "./spinner"


figma.connect(Spinner, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18665-25956", {
  props: {},
  example: () => <Spinner />,
})
