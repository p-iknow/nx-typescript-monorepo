import figma from "@figma/code-connect"
import { ToggleGroup, ToggleGroupItem } from "./toggle-group"


figma.connect(ToggleGroup, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18707-214048", {
  props: {},
  example: () => (
    <ToggleGroup>
      <ToggleGroupItem value="a">A</ToggleGroupItem>
      <ToggleGroupItem value="b">B</ToggleGroupItem>
      <ToggleGroupItem value="c">C</ToggleGroupItem>
    </ToggleGroup>
  ),
})
