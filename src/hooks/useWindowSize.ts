import { useEffect, useState } from 'react';

const getSize = () => ({ height: window.innerHeight, width: window.innerWidth });

// Waits for resizing to settle, as entering full screen resizes in several steps
const useWindowSize = () => {
  const [size, setSize] = useState(getSize);

  useEffect(() => {
    let timeout: number | undefined;
    const update = () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => setSize(getSize()), 200);
    }
    window.addEventListener('resize', update);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('resize', update);
    }
  }, [])

  return size;
}

export default useWindowSize;
