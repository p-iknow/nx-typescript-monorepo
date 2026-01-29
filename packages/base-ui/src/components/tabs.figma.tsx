import figma from "@figma/code-connect"
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "./tabs"


figma.connect(Tabs, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=183-532", {
  props: {},
  example: () => (
    <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">Tab 1 content</TabsContent>
      <TabsContent value="tab2">Tab 2 content</TabsContent>
    </Tabs>
  ),
})
