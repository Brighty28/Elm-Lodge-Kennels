/* Site-wide constants used for SEO (canonical URLs, sitemap, structured data). */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://elm-lodge-kennels.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Elm Lodge Kennels";

export const LOCAL_AREA = "Elm, near Wisbech, Cambridgeshire";
