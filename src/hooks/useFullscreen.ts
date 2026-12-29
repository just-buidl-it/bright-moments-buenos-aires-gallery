import { useEffect } from 'react';
import { useGalleryContext } from '../context';

const useFullScreen = () => {
  const [fullscreen, setFullScreen] = useGalleryContext(['fullscreen', 'setFullscreen']);

  // Resolves to whether full screen started. Browsers only allow this shortly after a click or key press
  const requestFullScreen = async () => {
    if (!document.fullscreenEnabled) {
      // full screen isn't possible here, so don't lock people out
      setFullScreen(true);
      return true;
    }
    try {
      await document.documentElement.requestFullscreen();
      return true;
    } catch (error) {
      console.error('Could not enter full screen', error);
      return false;
    }
  }

  useEffect(() => {
    const fullscreenHandler = () => setFullScreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', fullscreenHandler);
    return () => document.removeEventListener('fullscreenchange', fullscreenHandler);
  }, [setFullScreen])

  return { requestFullScreen, fullscreen }
}

export default useFullScreen;
