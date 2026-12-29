
export const getDimensions = (aspectRatio: string, viewInfo: boolean) => {
  const ratio = eval(aspectRatio);
  const windowHeight = viewInfo ? (window.innerHeight - 100) : window.innerHeight - 100
  const windowWidth = viewInfo ? (window.innerWidth - 100) : window.innerWidth - 100
  let height = windowHeight;
  let width = windowWidth * ratio;
  if (ratio > 1) {
    height = windowHeight;
    width = windowWidth / ratio;
  }
  return { height, width };
}
