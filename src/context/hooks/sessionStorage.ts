import { useMemo, useCallback } from 'react';

interface StorageType {
  seenWelcome: boolean,
}

const useSessionStorage = () => {
  const setSessionStorage = useCallback((key: keyof StorageType, value: string | boolean) => {
    sessionStorage.setItem(key, JSON.stringify(value));
  }, [])


  const getSessionStorage = <K extends keyof StorageType>(key: keyof StorageType, defaultValue: StorageType[K]): StorageType[K] => {
    const value = useMemo(() => sessionStorage.getItem(key), [key])

    return value ? JSON.parse(value) : defaultValue
  }

  const removeSessionStorage = useCallback((key: keyof StorageType) => {
    sessionStorage.removeItem(key);
  }, [])
  return { setSessionStorage, getSessionStorage, removeSessionStorage }
}

export default useSessionStorage;
