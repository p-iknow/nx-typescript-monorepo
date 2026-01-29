import figma from "@figma/code-connect"
import { ChartContainer } from "./chart"


figma.connect(ChartContainer, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=449-7503", {
  props: {},
  example: () => (
    <ChartContainer config={{}}>
      <div />
    </ChartContainer>
  ),
})
