// Copyright (c) 2026 Ankan Ghosh
// All rights reserved.

import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: { url: process.env.DATABASE_URL ?? 'postgres://patrika:patrika@localhost:5432/patrika' },
});
