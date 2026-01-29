import figma from "@figma/code-connect"
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "./collapsible"


figma.connect(Collapsible, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18597-96515", {
  props: {},
  example: () => (
    <Collapsible>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Collapsible content here.</CollapsibleContent>
    </Collapsible>
  ),
})
