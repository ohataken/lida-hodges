import { definePreview } from '@storybook/react-vite'
import { AppProviders } from '../src/AppProviders.tsx'

export default definePreview({
  addons: [],
  decorators: [
    (Story) => (
      <AppProviders>
        <Story />
      </AppProviders>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});