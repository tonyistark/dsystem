import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const contracts = sqliteTable('contracts', {
  id: text('id').primaryKey(),
  applicationId: text('application_id').notNull(),
  templateId: text('template_id').notNull(),
  status: text('status').notNull(), // draft, pending_signature, signed, funded
  generatedAt: text('generated_at').notNull().default(sql`CURRENT_TIMESTAMP`),
  signedAt: text('signed_at'),
  fundedAt: text('funded_at'),
  documentPath: text('document_path'),
  signatures: text('signatures'), // JSON string - array of Signature objects
});
