import { wagmi } from "../clients"
import config from '../config'

const useCollection = () => {
  const { queries: { useArtBlocksCollection, usePaperWorks } } = wagmi;
  const { data: data1, isError: isError1, isLoading: isLoading1 } = useArtBlocksCollection(config.contracts.brightMomentsAddress, config.tokenIds.deliriumBlooms)
  const { data: data2, isError: isError2, isLoading: isLoading2 } = useArtBlocksCollection(config.contracts.brightMomentsAddress, config.tokenIds.cuadro)
  const { data: data3, isError: isError3, isLoading: isLoading3 } = useArtBlocksCollection(config.contracts.brightMomentsAddress, config.tokenIds.desdeLejos)
  const { data: data4, isError: isError4, isLoading: isLoading4 } = useArtBlocksCollection(config.contracts.brightMomentsAddress, config.tokenIds.dolorGravitational)
  const { data: data5, isError: isError5, isLoading: isLoading5 } = useArtBlocksCollection(config.contracts.brightMomentsAddress, config.tokenIds.karne)
  const { data: data7, isError: isError7, isLoading: isLoading7 } = useArtBlocksCollection(config.contracts.brightMomentsAddress, config.tokenIds.subtractionReconfiguration)
  const { data: data9, isError: isError9, isLoading: isLoading9 } = useArtBlocksCollection(config.contracts.brightMomentsAddress, config.tokenIds.blink)
  const { data: data8, isError: isError8, isLoading: isLoading8 } = useArtBlocksCollection(config.contracts.brightMomentsAddress, config.tokenIds.vertigoLasLuces)
  const { data: data6, isError: isError6, isLoading: isLoading6 } = useArtBlocksCollection(config.contracts.brightMomentsAddress, config.tokenIds.soulsFromGaia)
  const { data: paperWorkData, isError: isPaperWorkError, isLoading: isPaperWorkLoading } = useArtBlocksCollection(config.contracts.paperWorksAddress, config.tokenIds.paperWork)
  const { data: cryptoPatagonianData, isError: isCryptoPatagonianError, isLoading: isCryptoPatagonianLoading } = useArtBlocksCollection(config.contracts.cryptoCitizens, config.tokenIds.cryptoPatagonian)
  console.log({ data1 })
  return {
    data: [
      data1,
      data2,
      data3,
      data4,
      data5,
      data6,
      data7,
      data8,
      data9,
      paperWorkData,
      cryptoPatagonianData
    ],
    isError: [
      isError1,
      isError2,
      isError3,
      isError4,
      isError5,
      isError6,
      isError7,
      isError8,
      isError9,
      isPaperWorkError,
      isCryptoPatagonianError,
    ].reduce(e => e),
    isLoading: [
      isLoading1,
      isLoading2,
      isLoading3,
      isLoading4,
      isLoading5,
      isLoading6,
      isLoading7,
      isLoading8,
      isLoading9,
      isPaperWorkLoading,
      isCryptoPatagonianLoading,
    ].reduce((l) => l)
  }
}

export default useCollection;
