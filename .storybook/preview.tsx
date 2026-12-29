import React from 'react';
import type { Preview } from "@storybook/react";
import { WagmiConfig } from 'wagmi'
import config from '../src/clients/wagmi/config'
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
      <WagmiConfig config={config}>
        <GalleryContext>
        <Story />
        </GalleryContext>
      </WagmiConfig>
    )
  ],
};

export default preview;
