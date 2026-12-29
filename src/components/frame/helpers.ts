const MARGIN = 100;

export const parseAspectRatio = (aspectRatio?: string | number): number => {
  const [width, height = 1] = String(aspectRatio ?? 1).split('/').map(Number);
  const ratio = width / height;
  return Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
}

export const getDimensions = (windowSize: { height: number, width: number }, aspectRatio?: string | number) => {
  const ratio = parseAspectRatio(aspectRatio);
  const height = Math.min(windowSize.height - MARGIN, (windowSize.width - MARGIN) / ratio);
  return { height, width: height * ratio };
}

export const getInfoScale = (windowWidth: number, width: number) => Math.min(0.75, (windowWidth / 2 - MARGIN) / width);
