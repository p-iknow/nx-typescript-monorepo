import figma from "@figma/code-connect"
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from "./empty"


figma.connect(Empty, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=18672-2914", {
  props: {},
  example: () => (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No results found</EmptyTitle>
        <EmptyDescription>
          Try adjusting your search or filters.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
})
