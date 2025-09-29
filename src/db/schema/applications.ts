import { sqliteTable, text, real, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

export const applications = sqliteTable('applications', {
  id: text('id').primaryKey(),
  dealershipId: text('dealership_id').notNull(),
  applicant: text('applicant').notNull(), // JSON string - Applicant object
  coApplicant: text('co_applicant'), // JSON string - Applicant object
  vehicle: text('vehicle'), // JSON string - Vehicle object
  status: text('status').notNull(), // draft, submitted, in_review, approved, etc.
  dealStructure: text('deal_structure'), // JSON string - DealStructure object
  decision: text('decision'), // JSON string - CreditDecision object
  createdAt: text('created_at').notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text('updated_at').notNull().default(sql`CURRENT_TIMESTAMP`),
  submittedBy: text('submitted_by').notNull(),
});

export const vehicles = sqliteTable('vehicles', {
  id: text('id').primaryKey(),
  vin: text('vin').notNull().unique(),
  year: integer('year').notNull(),
  make: text('make').notNull(),
  model: text('model').notNull(),
  mileage: integer('mileage').notNull(),
  bookValue: real('book_value'),
  type: text('type').notNull(), // new or used
  createdAt: text('created_at').notNull().default(sql`CURRENT_TIMESTAMP`),
});
