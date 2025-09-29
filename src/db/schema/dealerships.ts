import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const dealerships = sqliteTable('dealerships', {
  id: text('id').primaryKey(),
  legalName: text('legal_name').notNull(),
  dbaName: text('dba_name'),
  taxId: text('tax_id'), // encrypted
  dealerLicense: text('dealer_license').notNull(),
  phone: text('phone').notNull(),
  website: text('website'),
  address: text('address').notNull(), // JSON string
  settings: text('settings').notNull(), // JSON string
  active: integer('active', { mode: 'boolean' }).notNull().default(true),
  createdAt: text('created_at').notNull().default(sql`CURRENT_TIMESTAMP`),
});
