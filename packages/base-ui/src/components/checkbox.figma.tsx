import figma from "@figma/code-connect"
import { Checkbox } from "./checkbox"


figma.connect(Checkbox, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=46-112", {
  props: {
    checked: figma.enum("Checked", {
      Yes: true,
      No: false,
    }),
  },
  example: (props) => <Checkbox checked={props.checked} />,
})
