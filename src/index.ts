/** Wraps whitespace-separated words, leaving overlong words intact. */
export function wrap(value: string, width: number): string[] {
  if (!Number.isInteger(width) || width <= 0) {
    throw new RangeError("Wrap width must be a positive integer");
  }
  const words = value.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (line.length === 0) line = word;
    else if (line.length + 1 + word.length <= width) line += ` ${word}`;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line.length > 0) lines.push(line);
  return lines;
}
