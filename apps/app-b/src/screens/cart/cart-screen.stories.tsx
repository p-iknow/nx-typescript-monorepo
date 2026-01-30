import type { Meta, StoryObj } from '@storybook/react-vite'

import { CartScreen } from './cart-screen'

const meta = {
  title: 'Screens/Cart',
  component: CartScreen,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof CartScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
