/* Database schema. Shared content lives in `items` (one row per post, question, job, quote...) with a JSON body,
   per-member values in `kv`, site settings in `globals`. Access rules are enforced in lib/server/api.ts. */
import { sqliteTable, text, integer, primaryKey, index } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  pass: text('pass').notNull(),
  name: text('name').notNull(),
  role: text('role').notNull().default('member'),
  status: text('status').notNull().default('Active'),
  verified: integer('verified').notNull().default(0),
  disc: text('disc'),
  country: text('country'),
  city: text('city'),
  stage: text('stage'),
  created: integer('created'),
  last: integer('last')
});

export const sessions = sqliteTable('sessions', {
  token: text('token').primaryKey(),
  uid: text('uid').notNull(),
  expires: integer('expires').notNull()
}, t => [index('sessions_uid').on(t.uid)]);

export const kv = sqliteTable('kv', {
  uid: text('uid').notNull(),
  k: text('k').notNull(),
  v: text('v').notNull(),
  updated: integer('updated')
}, t => [primaryKey({ columns: [t.uid, t.k] })]);

export const items = sqliteTable('items', {
  kind: text('kind').notNull(),
  id: text('id').notNull(),
  owner: text('owner').notNull(),
  data: text('data').notNull(),
  created: integer('created'),
  updated: integer('updated')
}, t => [primaryKey({ columns: [t.kind, t.id] }), index('items_owner').on(t.owner)]);

export const msgs = sqliteTable('msgs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  sender: text('sender').notNull(),
  recip: text('recip').notNull(),
  body: text('body').notNull(),
  ts: integer('ts').notNull()
}, t => [index('msgs_pair').on(t.sender, t.recip)]);

export const globals = sqliteTable('globals', {
  k: text('k').primaryKey(),
  v: text('v').notNull(),
  updated: integer('updated')
});

export const meta = sqliteTable('meta', {
  k: text('k').primaryKey(),
  v: text('v').notNull()
});

export const hits = sqliteTable('hits', {
  ip: text('ip').notNull(),
  act: text('act').notNull(),
  ts: integer('ts').notNull()
}, t => [index('hits_ip_act').on(t.ip, t.act)]);
