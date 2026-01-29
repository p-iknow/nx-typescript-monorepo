import figma from "@figma/code-connect"
import { Toaster } from "./sonner"


figma.connect(Toaster, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18482-48401", {
  props: {},
  example: () => <Toaster />,
})
