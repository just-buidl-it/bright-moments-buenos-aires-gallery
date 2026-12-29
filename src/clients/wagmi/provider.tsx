import React from 'react';
import { WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import config from './config'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: true, retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 10000) },
  },
});

const EthereumProvider = ({ children }: { children: React.ReactNode }) => (
  <WagmiProvider config={config}>
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  </WagmiProvider>
)

export default EthereumProvider;
