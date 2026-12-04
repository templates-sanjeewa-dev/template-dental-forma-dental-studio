// Build-time public origin, never a guessed client domain or request Host header.
export function getMetadataBase(): URL | undefined {
  for (const candidate of [process.env.SITE_URL, process.env.DEPLOY_PRIME_URL, process.env.URL]) {
    if (!candidate) continue;
    try {
      const url = new URL(candidate);
      if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) continue;
      return new URL(url.origin);
    } catch {
      // Invalid values do not become public metadata.
    }
  }
  // Next.js supplies its local fallback during development. Set SITE_URL for
  // other production hosts and verify the resulting absolute social URLs.
  return undefined;
}
