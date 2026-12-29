import { useContractReads } from 'wagmi'
import brightMomentsAbi from '../../../abis/brightMoments';

export const useBuenosAiresCollection = (address, tokenConfig) => {
  const tokenId = `${tokenConfig.projectId}${tokenConfig.workId}`
  const { data: metaData, isError: isMetadataError, isLoading: isLoadingMetadata, ...rest } = useContractReads({
    contracts: [
      {
        address,
        abi: brightMomentsAbi,
        functionName: 'projectScriptInfo',
        args: [tokenConfig.projectId]
      },
      {
        address,
        abi: brightMomentsAbi,
        functionName: 'tokenIdToHash',
        args: [BigInt(tokenId)]
      },
      {
        address,
        abi: brightMomentsAbi,
        functionName: 'projectDetails',
        args: [tokenConfig.projectId]
      }
    ],
  })
  console.log({ metaData, rest }, [
    {
      address,
      abi: brightMomentsAbi,
      functionName: 'projectScriptInfo',
      args: [tokenConfig.projectId]
    },
    {
      address,
      functionName: 'tokenIdToHash',
      args: [BigInt(tokenId)]
    },
    {
      address,
      functionName: 'projectDetails',
      args: [tokenConfig.projectId]
    }
  ])
  const { data: scripts, isError, isLoading } = useContractReads({
    contracts: Array.from(Array(metaData && metaData[0]?.result ? Number(metaData[0]?.result[1]) : 0).keys()).map((idx) => ({
      address,
      abi: brightMomentsAbi,
      functionName: 'projectScriptByIndex',
      args: [BigInt(tokenConfig.projectId), idx]
    }))
  })
  console.log(scripts, isError, isLoading)
  const data = {
    scriptInfo: metaData?.[0]?.result?.[0] ? JSON.parse(metaData[0].result[0]) : undefined,
    hash: metaData && metaData[1]?.result,
    tokenId,
    script: scripts && scripts.reduce((acc, { result }) => acc + (result || ''), ''),
    projectDetails: metaData && metaData[2]?.result?.join('\n\n')
  }

  return { data, isError: isError || isMetadataError, isLoading: isLoading || isLoadingMetadata }

}

export default useBuenosAiresCollection;
