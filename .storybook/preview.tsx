import React from 'react';
import type { Preview } from "@storybook/react-vite";
import EthereumProvider from '../src/clients/wagmi/provider'
import GalleryContext from '../src/context';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

  },
  decorators: [
    (Story) => (
      <EthereumProvider>
        <GalleryContext>
        <Story />
        </GalleryContext>
      </EthereumProvider>
    )
  ],
};

export default preview;
