// Toggles cosmetic filtering off when the extension is paused or the site is allowlisted.
(async () => {
  const { enabled = true, allowlist = [] } = await chrome.storage.local.get(["enabled", "allowlist"]);
  const host = location.hostname;
  const allowed = allowlist.some((d) => host === d || host.endsWith("." + d));
  if (enabled && !allowed) return;
  const style = document.createElement("style");
  style.textContent = "ins.adsbygoogle,.adsbygoogle,[id^='google_ads_'],[id^='div-gpt-ad'],iframe[src*='doubleclick.net'],iframe[src*='googlesyndication.com'],.ad-banner,.ad-container,.ad-slot,.advert,.advertisement,.sponsored-ad,.banner-ad,.taboola,.trc_related_container,.OUTBRAIN,[data-ad-slot],[data-google-query-id],[aria-label='Advertisement']{display:revert !important;}";
  (document.head || document.documentElement).appendChild(style);
})();
