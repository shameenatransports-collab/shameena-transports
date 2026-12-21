export const MAX_DESCRIPTION = 155;

/** Joins whole sentences while they fit, so search descriptions never end mid-sentence. */
export function composeDescription(...sentences: string[]): string {
  return sentences.reduce((text, sentence) => {
    const next = text ? `${text} ${sentence}` : sentence;
    return next.length <= MAX_DESCRIPTION || !text ? next : text;
  }, "");
}
