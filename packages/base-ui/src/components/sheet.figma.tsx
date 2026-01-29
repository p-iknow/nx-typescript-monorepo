import figma from "@figma/code-connect"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./sheet"


figma.connect(Sheet, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=220-4633", {
  props: {},
  example: () => (
    <Sheet>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Sheet Title</SheetTitle>
          <SheetDescription>Sheet description text.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
})
