import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProductListScreen } from './product-list-screen'

const meta = {
  title: 'Screens/ProductList',
  component: ProductListScreen,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ProductListScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
