import { defineCachedHandler } from "nitro/cache";
import { useRuntimeConfig } from "nuxt/server";

export default defineCachedHandler(async () => {
  const { instagram } = useRuntimeConfig();

  const instagramFeed = new InstagramFeed(instagram.accessToken);
  await instagramFeed.refreshAccessToken();

  const feed = await instagramFeed.getFeed({
    fields: ["permalink", "timestamp", "caption", "media_url", "media_type", "thumbnail_url", "is_shared_to_feed"],
    limit: 80
  });

  return feed.data.filter(post => post.is_shared_to_feed);
}, {
  group: "api",
  name: "instagram",
  getKey: () => "feed",
  maxAge: 86400
});
