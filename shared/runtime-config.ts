export const APP_NAME = "OmniFrame";
export const APP_DISPLAY_NAME = APP_NAME;
export const APP_BASE_URL = "https://omniframe.vercel.app";

/** `pub-…` z panelu AdSense. Puste: bez ads.txt i znacznika konta. */
export const ADSENSE_PUBLISHER_ID: string = "";

export const DEFAULT_GOOGLE_CLIENT_ID =
  "181921852616-kqff26dgukqpg5o46ulkik3ir2hcri4r.apps.googleusercontent.com";

export const DEFAULT_API_BASE_URL_DEV = "/api";
/** Adres strony, nie API: inaczej cookie sesji są cudze i przeglądarki je blokują. */
export const DEFAULT_API_BASE_URL_PROD = "/api";

export function resolveApiBaseUrl(
  configuredValue: string | undefined,
  isProd: boolean,
): string {
  const fallback = isProd
    ? DEFAULT_API_BASE_URL_PROD
    : DEFAULT_API_BASE_URL_DEV;
  return (configuredValue?.trim() || fallback).replace(/\/+$/, "");
}
