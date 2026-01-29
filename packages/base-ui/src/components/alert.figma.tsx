import figma from "@figma/code-connect"
import { Alert, AlertTitle, AlertDescription } from "./alert"


figma.connect(Alert, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=26-160", {
  props: {
    showTitle: figma.boolean("Title"),
    showDescription: figma.boolean("Description"),
    titleText: figma.string("Title Text"),
    descriptionText: figma.string("Description Text"),
  },
  example: (props) => (
    <Alert>
      {props.showTitle && <AlertTitle>{props.titleText}</AlertTitle>}
      {props.showDescription && (
        <AlertDescription>{props.descriptionText}</AlertDescription>
      )}
    </Alert>
  ),
})
