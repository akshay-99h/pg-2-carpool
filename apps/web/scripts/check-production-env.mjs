// The app refuses to sign logins with a short key in production. Stop the build
// instead, so the version that is already live keeps working.
if (process.env.VERCEL_ENV === 'production' && (process.env.AUTH_SECRET ?? '').length < 32) {
  console.error('AUTH_SECRET must be at least 32 characters in production.');
  process.exit(1);
}
