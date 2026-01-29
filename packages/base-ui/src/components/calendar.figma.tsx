import figma from "@figma/code-connect"
import { Calendar } from "./calendar"


figma.connect(Calendar, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=17179-197284", {
  props: {},
  example: () => <Calendar />,
})
