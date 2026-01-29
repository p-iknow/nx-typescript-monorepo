import figma from "@figma/code-connect"
import { Field, FieldLabel, FieldDescription } from "./field"


figma.connect(Field, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18684-15220", {
  props: {},
  example: () => (
    <Field>
      <FieldLabel>Label</FieldLabel>
      <FieldDescription>A description for the field.</FieldDescription>
    </Field>
  ),
})
