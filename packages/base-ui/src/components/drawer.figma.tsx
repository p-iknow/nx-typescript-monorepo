import figma from "@figma/code-connect"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from "./drawer"


figma.connect(Drawer, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=244-2831", {
  props: {},
  example: () => (
    <Drawer>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Drawer Title</DrawerTitle>
          <DrawerDescription>Drawer description text.</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  ),
})
