import figma from "@figma/code-connect"
import { RadioGroup, RadioGroupItem } from "./radio-group"


figma.connect(RadioGroup, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=65-326", {
  props: {},
  example: () => (
    <RadioGroup defaultValue="option-1">
      <RadioGroupItem value="option-1" />
      <RadioGroupItem value="option-2" />
    </RadioGroup>
  ),
})
