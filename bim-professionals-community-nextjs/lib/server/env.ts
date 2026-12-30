/* Server configuration, read from environment variables (see .env.example). */
const flag = (v: string | undefined, d: boolean) => (v === undefined || v === '' ? d : v === '1' || v.toLowerCase() === 'true');

export const env = {
  siteUrl: (process.env.SITE_URL || 'http://localhost:3000').replace(/\/+$/, ''),
  setupCode: process.env.SETUP_CODE || '',
  databaseUrl: process.env.DATABASE_URL || 'file:./data/bpc.db',
  databaseAuthToken: process.env.DATABASE_AUTH_TOKEN || undefined,
  noindex: flag(process.env.SITE_NOINDEX, false),
  allowRegistration: flag(process.env.ALLOW_REGISTRATION, true),
  sessionDays: Math.max(1, Number(process.env.SESSION_DAYS) || 30)
};
