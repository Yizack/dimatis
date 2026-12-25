export * as z from "zod";
export { $fetch } from "ofetch";

export const normalizeLyrics = (lyrics: string) => {
  return lyrics.replace(/\r\n/g, "\n").trim();
};
