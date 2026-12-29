import React, { createContext, useContext, useState } from 'react';
import useSessionStorage from './hooks/sessionStorage';
import useBlockSmallDevices from '../hooks/useBlockSmallDevices';

interface State {
  seenWelcome: boolean,
  setSeenWelcome: () => void,
  fullscreen: boolean,
  setFullscreen: (b: boolean) => void,
  isMobile: boolean,
  isSmall: boolean,
}

const Context = createContext<State>({ seenWelcome: false, setSeenWelcome: () => { }, fullscreen: false, setFullscreen: () => { }, isMobile: false, isSmall: false });

export function useGalleryContext<K extends keyof State, K1 extends keyof State, K2 extends keyof State>(keys: [K, K1, K2]): [State[K], State[K1], State[K2]];
export function useGalleryContext<K extends keyof State, K1 extends keyof State>(keys: [K, K1]): [State[K], State[K1]];
export function useGalleryContext<K extends keyof State>(keys: [K]): [State[K]];
export function useGalleryContext<K extends keyof State>(keys: K[]): State[K][] {
  const context = useContext(Context);
  return keys.map((k) => context[k]);
}

const GalleryContext = ({ children }) => {
  const [fullscreen, setFullscreen] = useState(false);
  const { isMobile, isSmall } = useBlockSmallDevices();
  const { getSessionStorage, setSessionStorage } = useSessionStorage();

  const setSeenWelcome = () => {
    setSessionStorage('seenWelcome', true)
  }
  const seenWelcome = getSessionStorage('seenWelcome', false)
  return (
    <Context.Provider value={{
      seenWelcome, setSeenWelcome, fullscreen, setFullscreen, isMobile, isSmall,
    }}>
      {children}
    </Context.Provider >
  )
}

export default GalleryContext;
