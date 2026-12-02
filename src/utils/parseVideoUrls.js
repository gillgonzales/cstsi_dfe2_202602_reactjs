export function extractYouTubeId(url) {
  if (!url) return null;

  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.searchParams.has('v')) {
      return parsedUrl.searchParams.get('v');
    }

    if (parsedUrl.hostname === 'youtu.be') {
      return parsedUrl.pathname.slice(1);
    }

    const pathMatch = parsedUrl.pathname.match(/\/(embed|shorts)\/([^/?]+)/);
    if (pathMatch) {
      return pathMatch[2];
    }
  } catch {
    const regexMatch = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})(?:[&?]|$)/);
    return regexMatch ? regexMatch[1] : null;
  }

  return null;
}
