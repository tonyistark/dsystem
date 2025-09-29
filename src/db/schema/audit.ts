import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const auditLogs = sqliteTable('audit_logs', {
  id: text('id').primaryKey(),
  eventId: text('event_id').notNull(),
  timestamp: text('timestamp').notNull().default(sql`CURRENT_TIMESTAMP`),
  userId: text('user_id').notNull(),
  action: text('action').notNull(),
  entityType: text('entity_type').notNull(), // application, contract, user, etc.
  entityId: text('entity_id').notNull(),
  changes: text('changes'), // JSON string
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
  sessionId: text('session_id'),
});
