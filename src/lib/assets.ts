export const PROJECT_SCREENSHOT_SLUGS = [
  'alba-34',
  'nailplus',
  'dtst-passport',
  'law-office',
  'kamigo',
  'kobo',
  'gymday',
  'prm393-studio',
  'dtst-landing',
  'raccoon-phim',
  'rimberio-coffee',
] as const;

export type ProjectScreenshotSlug = (typeof PROJECT_SCREENSHOT_SLUGS)[number];

export function assetUrl(
  relativePath: string,
  baseUrl: string = import.meta.env.BASE_URL ?? './'
): string {
  const cleanPath = relativePath.replace(/^\/+/, '');
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}${cleanPath}`;
}
