import figma from "@figma/code-connect"
import { Slider } from "./slider"


figma.connect(Slider, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=17382-13106", {
  props: {},
  example: () => <Slider defaultValue={[50]} max={100} step={1} />,
})
