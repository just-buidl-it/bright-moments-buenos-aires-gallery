const MARGIN = 100;

// Aspect ratios are stored on chain as a number, "0.5625" or "3/2"
export const parseAspectRatio = (aspectRatio?: string | number): number => {
  const [width, height = 1] = String(aspectRatio ?? 1).split('/').map(Number);
  const ratio = width / height;
  return Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
}

// Largest box with the given aspect ratio that fits in the window
export const getDimensions = (windowSize: { height: number, width: number }, aspectRatio?: string | number) => {
  const ratio = parseAspectRatio(aspectRatio);
  const height = Math.min(windowSize.height - MARGIN, (windowSize.width - MARGIN) / ratio);
  return { height, width: height * ratio };
}

// Scale that fits the art in the left half of the window, next to its description
export const getInfoScale = (windowWidth: number, width: number) => Math.min(0.75, (windowWidth / 2 - MARGIN) / width);
