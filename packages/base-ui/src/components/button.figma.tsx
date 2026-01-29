import figma from "@figma/code-connect"
import { Button } from "./button"


figma.connect(Button, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=37-931", {
  props: {
    variant: figma.enum("Variant", {
      Default: "default",
      Secondary: "secondary",
      Destructive: "destructive",
      Outline: "outline",
      Ghost: "ghost",
      Link: "link",
    }),
    size: figma.enum("Size", {
      default: "default",
      sm: "sm",
      lg: "lg",
      icon: "icon",
      "icon-sm": "icon-sm",
      "icon-lg": "icon-lg",
    }),
    children: figma.string("Button Text"),
    disabled: figma.enum("State", {
      Disabled: true,
    }),
  },
  example: (props) => (
    <Button variant={props.variant} size={props.size} disabled={props.disabled}>
      {props.children}
    </Button>
  ),
})
