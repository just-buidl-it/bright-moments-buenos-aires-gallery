import { useEffect } from 'react';
import { useGalleryContext } from '../context';

const useFullScreen = (ref) => {
  const [fullscreen, setFullScreen] = useGalleryContext(['fullscreen', 'setFullscreen']);

  const requestFullScreen = () => {
    ref.current?.requestFullscreen()
  }
  useEffect(() => {
    const fullscreenHandler = () => {
      if (!document.fullscreenElement) {
        setFullScreen(false);
      } else {
        setFullScreen(true);
      }
    }
    document.addEventListener('fullscreenchange', fullscreenHandler);
    return () => {
      document.removeEventListener('fullscreenchange', fullscreenHandler);
    }
  })

  return { requestFullScreen, fullscreen}
}

export default useFullScreen;
