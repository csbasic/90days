# Staging HTTP Basic Authentication

The Next.js middleware protects the staging deployment with HTTP Basic Authentication.

## Hostinger staging environment variables

Set these in the **staging Web App only**:

- `STAGING_AUTH_ENABLED=true`
- `STAGING_AUTH_USER=<your-private-username>`
- `STAGING_AUTH_PASSWORD=<a-long-random-password>`

Use a unique password (ideally 24+ random characters). Do not commit real credentials or place them in frontend code.

If authentication is enabled but either credential is missing, the middleware returns **503** instead of exposing the staging site. Requests without valid credentials receive **401** and a browser sign-in prompt.

## Production

Do not set `STAGING_AUTH_ENABLED=true` on the production app. When the variable is absent or set to `false`, the middleware passes requests through, leaving the public production site accessible.

## Notes

- HTTPS must be enabled for the staging hostname. HTTP Basic credentials are only protected in transit by HTTPS.
- The middleware also adds `X-Robots-Tag: noindex, nofollow, noarchive`; this discourages search indexing but is not an access-control mechanism.
- Protect any separate APIs, storage, databases, and preview services independently. This middleware protects requests handled by this Next.js app.
- After setting the variables in Hostinger, redeploy/restart the staging app so the middleware receives them.
