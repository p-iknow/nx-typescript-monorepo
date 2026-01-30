import type { Meta, StoryObj } from '@storybook/react-vite'

import { OrderHistoryScreen } from './order-history-screen'

const meta = {
  title: 'Screens/OrderHistory',
  component: OrderHistoryScreen,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof OrderHistoryScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
