export function interpolateColor(from: number, to: number, t: number): number {
  const ratio = Math.min(1, Math.max(0, t));

  const fromRed = (from >> 16) & 0xff;
  const fromGreen = (from >> 8) & 0xff;
  const fromBlue = from & 0xff;

  const toRed = (to >> 16) & 0xff;
  const toGreen = (to >> 8) & 0xff;
  const toBlue = to & 0xff;

  const red = Math.round(fromRed + (toRed - fromRed) * ratio);
  const green = Math.round(fromGreen + (toGreen - fromGreen) * ratio);
  const blue = Math.round(fromBlue + (toBlue - fromBlue) * ratio);

  return (red << 16) | (green << 8) | blue;
}

export function darkenColor(color: number, amount: number): number {
  return interpolateColor(color, 0x000000, amount);
}
