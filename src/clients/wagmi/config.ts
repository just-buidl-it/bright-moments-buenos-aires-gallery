import { createConfig, mainnet } from 'wagmi'
import { createPublicClient, http } from 'viem'


const wagmiConfig = createConfig({
  autoConnect: true,
  publicClient: createPublicClient({
    chain: mainnet,
    // group reads into fewer requests so the public RPC doesn't rate limit us
    // (cloudflare-eth.com rejects batches of more than 10)
    transport: http(undefined, { batch: { batchSize: 10, wait: 50 } }),
  }),
})
// const tokenData = config.brightMomentsTokenIds[index - 1] || [0, 0]

export default wagmiConfig;
