import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const documents = sqliteTable('documents', {
  id: text('id').primaryKey(),
  applicationId: text('application_id').notNull(),
  type: text('type').notNull(), // proof_of_income, proof_of_residence, etc.
  fileName: text('file_name').notNull(),
  fileSize: integer('file_size').notNull(),
  mimeType: text('mime_type').notNull(),
  uploadedBy: text('uploaded_by').notNull(),
  uploadedAt: text('uploaded_at').notNull().default(sql`CURRENT_TIMESTAMP`),
  ocrProcessed: integer('ocr_processed', { mode: 'boolean' }).default(false),
  extractedData: text('extracted_data'), // JSON string
  path: text('path'), // local file path
});
