import figma from "@figma/code-connect"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "./alert-dialog"


figma.connect(AlertDialog, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=83-122", {
  props: {
    titleText: figma.string("Title Text"),
    descriptionText: figma.string("Description Text"),
  },
  example: (props) => (
    <AlertDialog>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{props.titleText}</AlertDialogTitle>
          <AlertDialogDescription>
            {props.descriptionText}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
})
