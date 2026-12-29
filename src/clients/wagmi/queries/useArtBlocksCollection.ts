import { useReadContracts } from 'wagmi'
import brightMomentsAbi from '../../../abis/brightMoments';

interface TokenConfig {
  projectId: string,
  workId: string,
}

// Token data and scripts don't change, so never refetch once loaded
const query = { staleTime: Infinity, gcTime: Infinity };

export const useArtBlocksCollection = (contractAddress: string, { projectId, workId }: TokenConfig) => {
  const contract = { address: contractAddress as `0x${string}`, abi: brightMomentsAbi } as const;
  const tokenId = `${projectId}${workId}`

  // allowFailure: false makes a failed read an error, so it is retried instead of leaving gaps in the art script
  const { data: metaData, isError: isMetadataError, isLoading: isLoadingMetadata } = useReadContracts({
    allowFailure: false,
    contracts: [
      { ...contract, functionName: 'projectScriptInfo', args: [BigInt(projectId)] },
      { ...contract, functionName: 'tokenIdToHash', args: [BigInt(tokenId)] },
      { ...contract, functionName: 'projectDetails', args: [BigInt(projectId)] },
    ],
    query,
  })
  const [scriptInfo, hash, projectDetails] = metaData ?? [];

  const { data: scripts, isError, isLoading } = useReadContracts({
    allowFailure: false,
    // bytes of calldata per call: about two script chunks, as some RPC nodes reject replies over 100kB
    batchSize: 200,
    contracts: Array.from({ length: Number(scriptInfo?.[1] ?? 0) }, (_, idx) => (
      { ...contract, functionName: 'projectScriptByIndex', args: [BigInt(projectId), BigInt(idx)] } as const
    )),
    query,
  })

  const data = {
    scriptInfo: scriptInfo?.[0] ? JSON.parse(scriptInfo[0]) : undefined,
    hash,
    tokenId,
    script: scripts?.join(''),
    projectDetails: projectDetails?.filter(Boolean).join('\n\n'),
  }

  return { data, isError: isError || isMetadataError, isLoading: isLoading || isLoadingMetadata }
}

export default useArtBlocksCollection;
