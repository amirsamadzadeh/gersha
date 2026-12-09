const LOGIN_PATH = "/login-register";
const FALLBACK = "/";

// only same-site paths are allowed, so the login page can't be used to send users to another site
export function getSafeRedirect(
  raw: string | string[] | null | undefined,
): string {
  const value = Array.isArray(raw) ? raw[0] : raw;

  if (!value) return FALLBACK;

  // must be a relative path like "/cart" or "/products?category=sets"
  // "//evil.com" and "/\evil.com" are treated as other sites by browsers
  if (!value.startsWith("/")) return FALLBACK;
  if (value.startsWith("//") || value.includes("\\")) return FALLBACK;

  // control characters (line breaks, tabs, ...)
  if (/[\u0000-\u001f\u007f]/.test(value)) return FALLBACK;

  // never send the user back to the login page itself
  if (value === LOGIN_PATH || /^\/login-register([/?#]|$)/.test(value)) {
    return FALLBACK;
  }

  return value;
}

// "/cart" -> "/login-register?redirect=%2Fcart"
export function buildLoginUrl(returnTo: string): string {
  const safe = getSafeRedirect(returnTo);

  return safe === FALLBACK
    ? LOGIN_PATH
    : `${LOGIN_PATH}?redirect=${encodeURIComponent(safe)}`;
}
