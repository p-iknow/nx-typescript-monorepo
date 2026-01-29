import figma from "@figma/code-connect"
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "./resizable"


figma.connect(ResizablePanelGroup, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18449-210", {
  props: {},
  example: () => (
    <ResizablePanelGroup direction="horizontal">
      <ResizablePanel>Panel 1</ResizablePanel>
      <ResizableHandle />
      <ResizablePanel>Panel 2</ResizablePanel>
    </ResizablePanelGroup>
  ),
})
