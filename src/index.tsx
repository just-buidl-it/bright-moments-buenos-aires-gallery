import React from 'react';
import { WagmiConfig } from 'wagmi'
import config from './clients/wagmi/config'
import Gallery from './gallery';
import GalleryContext from './context';

const App = () => {
  return (
    <WagmiConfig config={config}>
      <GalleryContext>
        <style>
          {`@import url('https://fonts.googleapis.com/css2?family=Fragment+Mono&display=swap');`}
        </style>
        <Gallery />
      </GalleryContext>
    </WagmiConfig>
  )
}

// Separate state from views
// loading iframe
// info
// interactions