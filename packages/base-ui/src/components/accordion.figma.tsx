import figma from "@figma/code-connect"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./accordion"


figma.connect(Accordion, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=22-516", {
  props: {
    triggerText: figma.string("Trigger Text"),
    contentText: figma.string("Content Text"),
  },
  example: (props) => (
    <Accordion>
      <AccordionItem value="item-1">
        <AccordionTrigger>{props.triggerText}</AccordionTrigger>
        <AccordionContent>{props.contentText}</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
})
