import type { Meta, StoryObj } from '@storybook/react-vite'

import { FormScreen } from './form-screen'

const meta = {
  title: 'Screens/Form',
  component: FormScreen,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof FormScreen>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
