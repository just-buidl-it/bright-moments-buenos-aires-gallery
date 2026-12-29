import { createConfig, http } from 'wagmi'
import { mainnet } from 'wagmi/chains'

const wagmiConfig = createConfig({
  chains: [mainnet],
  // merging every read into one call makes replies too big for some RPC nodes
  batch: { multicall: false },
  transports: {
    // group reads into fewer requests so the public RPC doesn't rate limit us
    // (cloudflare-eth.com rejects batches of more than 10)
    [mainnet.id]: http('https://cloudflare-eth.com', { batch: { batchSize: 10, wait: 50 } }),
  },
})

export default wagmiConfig;
