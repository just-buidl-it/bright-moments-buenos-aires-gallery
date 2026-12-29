import React from 'react';
import { createRoot } from 'react-dom/client';
import EthereumProvider from './clients/wagmi/provider'
import Gallery from './gallery';
import GalleryContext from './context';

const App = () => (
  <EthereumProvider>
    <GalleryContext>
      <Gallery />
    </GalleryContext>
  </EthereumProvider>
)

createRoot(document.getElementById('root') as HTMLElement).render(<App />);
