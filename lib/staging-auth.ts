const encoder = new TextEncoder();

function constantTimeEqual(left: string, right: string): boolean {
  const a = encoder.encode(left);
  const b = encoder.encode(right);
  let difference = a.length ^ b.length;
  const length = Math.max(a.length, b.length);

  for (let index = 0; index < length; index += 1) {
    difference |= (a[index] ?? 0) ^ (b[index] ?? 0);
  }

  return difference === 0;
}

export function isValidBasicAuth(authorization: string | null): boolean {
  const expectedUsername = process.env.STAGING_AUTH_USER;
  const expectedPassword = process.env.STAGING_AUTH_PASSWORD;

  if (!expectedUsername || !expectedPassword || !authorization) {
    return false;
  }

  const match = /^Basic\\s+([A-Za-z0-9+/]+={0,2})$/i.exec(authorization.trim());
  if (!match) return false;

  try {
    const decoded = atob(match[1]);
    const credentials = new TextDecoder("utf-8", { fatal: true }).decode(
      Uint8Array.from(decoded, (character) => character.charCodeAt(0)),
    );
    const separator = credentials.indexOf(":");
    if (separator < 0) return false;

    const username = credentials.slice(0, separator);
    const password = credentials.slice(separator + 1);

    // Evaluate both comparisons so a username mismatch does not skip the
    // password comparison.
    const usernameMatches = constantTimeEqual(username, expectedUsername);
    const passwordMatches = constantTimeEqual(password, expectedPassword);
    return usernameMatches && passwordMatches;
  } catch {
    return false;
  }
}
