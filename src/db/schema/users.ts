import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  dealershipId: text('dealership_id').notNull(),
  email: text('email').notNull().unique(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  role: text('role').notNull(), // dealer_principal, finance_manager, sales_representative, administrator
  permissions: text('permissions').notNull(), // JSON string
  preferences: text('preferences').notNull(), // JSON string
  active: integer('active', { mode: 'boolean' }).notNull().default(true),
  createdAt: text('created_at').notNull().default(sql`CURRENT_TIMESTAMP`),
  lastLogin: text('last_login'),
});
