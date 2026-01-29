import figma from "@figma/code-connect"
import {
  Item,
  ItemContent,
  ItemTitle,
  ItemDescription,
} from "./item"


figma.connect(Item, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18672-198607", {
  props: {},
  example: () => (
    <Item>
      <ItemContent>
        <ItemTitle>Item Title</ItemTitle>
        <ItemDescription>Item description text.</ItemDescription>
      </ItemContent>
    </Item>
  ),
})
