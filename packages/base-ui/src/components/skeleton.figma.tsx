import figma from "@figma/code-connect"
import { Skeleton } from "./skeleton"


figma.connect(Skeleton, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=295-462", {
  props: {},
  example: () => <Skeleton className="h-4 w-[200px]" />,
})
