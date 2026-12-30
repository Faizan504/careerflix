/* One database connection per server process. Locally DATABASE_URL is a SQLite file (created on first run);
   in production point it at a hosted libSQL database such as Turso. Migrations in ./drizzle run automatically. */
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { createClient, type Client } from '@libsql/client';
import { drizzle, type LibSQLDatabase } from 'drizzle-orm/libsql';
import { migrate } from 'drizzle-orm/libsql/migrator';
import { env } from './env';
import * as schema from './schema';

type DB = LibSQLDatabase<typeof schema>;
const g = globalThis as unknown as { __bpcDb?: { client: Client; db: DB; ready: Promise<void> } };

function open() {
  const url = env.databaseUrl;
  if (url.startsWith('file:')) {
    const file = url.slice(5);
    fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
  }
  const client = createClient({ url, authToken: env.databaseAuthToken });
  const db = drizzle(client, { schema });
  const ready = (async () => {
    if (url.startsWith('file:')) await client.execute('PRAGMA journal_mode=WAL').catch(() => undefined);
    await client.execute('PRAGMA busy_timeout=5000').catch(() => undefined);
    await migrate(db, { migrationsFolder: path.join(process.cwd(), 'drizzle') });
  })();
  return { client, db, ready };
}

/* the database, migrated and ready */
export async function getDb(): Promise<DB> {
  if (!g.__bpcDb) g.__bpcDb = open();
  await g.__bpcDb.ready;
  return g.__bpcDb.db;
}
