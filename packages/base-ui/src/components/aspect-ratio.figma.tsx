import figma from "@figma/code-connect"
import { AspectRatio } from "./aspect-ratio"


figma.connect(AspectRatio, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=28-1540", {
  props: {},
  example: () => (
    <AspectRatio ratio={16 / 9}>
      <img src="/placeholder.jpg" alt="Placeholder" className="object-cover" />
    </AspectRatio>
  ),
})
