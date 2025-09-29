import type { Config } from 'drizzle-kit';

export default {
  schema: './src/db/schema/*',
  out: './src/migrations',
  driver: 'better-sqlite',
  dbCredentials: {
    url: './dev.db',
  },
} satisfies Config;
