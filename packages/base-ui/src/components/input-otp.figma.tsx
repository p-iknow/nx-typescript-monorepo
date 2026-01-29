import figma from "@figma/code-connect"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "./input-otp"


figma.connect(InputOTP, "https://www.figma.com/design/4HjOfQtQ7s0NE911rvBeKl?node-id=81-141", {
  props: {},
  example: () => (
    <InputOTP maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
})
