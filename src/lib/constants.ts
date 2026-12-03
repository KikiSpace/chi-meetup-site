// Event configuration constants

// CHI 2027 workshop submission form (Google Form).
// Paste the form's share link here (Send → link icon, e.g. https://forms.gle/xxxx).
// While this is empty, the site shows "Submissions Opening Soon" instead of a submit button.
// Community Discord invite. Use an invite set to never expire
// (Discord: Invite People → Edit invite link → Expire after: Never).
export const DISCORD_INVITE_URL = 'https://discord.gg/53EYSBjBn';

export const SUBMISSION_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSf6tTJcgiASJ6WwhF2f4hrZE0kw4nJg7Pqi9ZxqnP8jnPTQ9A/viewform';

// Survey open date: February 5, 2026 at midnight Singapore time (UTC+8)
export const SURVEY_OPEN_DATE = new Date('2026-02-05T00:00:00+08:00');

// Survey and RSVP links (update when available)
export const SURVEY_URL = 'https://example.com/survey';
export const SIGNUP_URL = 'https://example.com/signup';
export const CONTRIBUTE_URL = 'https://example.com/contribute';

// Deployment configuration
// Supports both custom domain and GitHub Pages subdirectory deployment
const REPO_NAME = 'chi-meetup-site';

// Check if deploying to custom domain
const isCustomDomain = process.env.NEXT_PUBLIC_CUSTOM_DOMAIN === 'true';
const isProduction = process.env.NODE_ENV === 'production';

// Base path for assets (empty for custom domain, /repo-name for GitHub Pages subdirectory)
export const BASE_PATH = isCustomDomain || !isProduction ? '' : `/${REPO_NAME}`;

// Helper function to get asset URLs with correct basePath
export function getAssetUrl(path: string): string {
  // Remove leading slash if present
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return BASE_PATH ? `${BASE_PATH}/${cleanPath}` : `/${cleanPath}`;
}
