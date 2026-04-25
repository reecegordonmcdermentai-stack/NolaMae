import { sql } from "drizzle-orm";
import { pgTable, text, varchar, bigint, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const families = pgTable("families", {
  code: varchar("code", { length: 20 }).primaryKey(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const entries = pgTable("entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  familyCode: varchar("family_code", { length: 20 }).notNull(),
  type: varchar("type", { length: 120 }).notNull(),
  timestamp: bigint("timestamp", { mode: "number" }).notNull(),
  loggedBy: varchar("logged_by", { length: 60 }).notNull(),
});

export const insertEntrySchema = createInsertSchema(entries).omit({
  id: true,
});

export type InsertEntry = z.infer<typeof insertEntrySchema>;
export type Entry = typeof entries.$inferSelect;
export type Family = typeof families.$inferSelect;
