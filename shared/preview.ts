import { definePreview } from '@storybook/react-vite';

export default definePreview({
  addons: [],
  parameters: {
    backgrounds: {
      options: {
        light: { name: 'Light', value: '#ffffff' },
        dark: { name: 'Dark', value: '#333333' },
        red: { name: 'Red', value: '#ff0000' },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'red' },
  },
});
