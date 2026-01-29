import figma from "@figma/code-connect"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "./dialog"


figma.connect(Dialog, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=112-602", {
  props: {},
  example: () => (
    <Dialog>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog Title</DialogTitle>
          <DialogDescription>Dialog description text.</DialogDescription>
        </DialogHeader>
        <DialogFooter>Footer actions</DialogFooter>
      </DialogContent>
    </Dialog>
  ),
})
