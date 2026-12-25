import { defineCachedHandler } from "nitro/cache";
import { useKV } from "nitro/kv";
import { createError, getQuery, getValidatedQuery } from "nuxt/server";

export default defineCachedHandler(async (event) => {
  const { track } = await getValidatedQuery(event, z.object({
    track: z.string()
  }).parse);

  const lyrics = await useKV("assets/server/lyrics").getItemRaw(track + ".txt");

  if (!lyrics) {
    throw createError({
      status: ErrorCode.NOT_FOUND,
      message: "No lyrics found"
    });
  }

  event.res.headers.set("Content-Type", "text/plain");
  return normalizeLyrics(lyrics.toString());
}, {
  swr: false,
  group: "api",
  name: "lyrics",
  allowQuery: ["track"],
  getKey: event => getQuery(event).track as string,
  maxAge: 86400 * 30 * 6 // 6 months cache
});
