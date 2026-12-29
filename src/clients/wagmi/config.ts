import { createConfig, mainnet } from 'wagmi'
import { createPublicClient, http } from 'viem'


const wagmiConfig = createConfig({
  autoConnect: true,
  publicClient: createPublicClient({
    chain: mainnet,
    transport: http(),
  }),
})
// const tokenData = config.brightMomentsTokenIds[index - 1] || [0, 0]

export default wagmiConfig;
