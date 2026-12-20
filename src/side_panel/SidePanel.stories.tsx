import Box from '@mui/material/Box'
import preview from '../../.storybook/preview.tsx'
import { SidePanel } from './SidePanel.tsx'

const meta = preview.meta({
  title: 'Screens/Side Panel',
  component: SidePanel,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: 360, minHeight: '100vh', borderRight: 1, borderColor: 'divider' }}>
        <Story />
      </Box>
    ),
  ],
})

export const Default = meta.story()
