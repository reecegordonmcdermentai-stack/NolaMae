import { db } from "./db";
import { families, entries } from "@shared/schema";
import { type InsertEntry, type Entry, type Family } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getOrCreateFamily(code: string): Promise<{ family: Family; isNew: boolean }>;
  getEntriesByFamily(familyCode: string): Promise<Entry[]>;
  addEntry(entry: InsertEntry): Promise<Entry>;
  deleteEntry(id: string): Promise<void>;
}

export class DbStorage implements IStorage {
  async getOrCreateFamily(code: string): Promise<{ family: Family; isNew: boolean }> {
    const upperCode = code.toUpperCase();
    const existing = await db.select().from(families).where(eq(families.code, upperCode));
    if (existing.length > 0) {
      return { family: existing[0], isNew: false };
    }
    const created = await db.insert(families).values({ code: upperCode }).returning();
    return { family: created[0], isNew: true };
  }

  async getEntriesByFamily(familyCode: string): Promise<Entry[]> {
    return db.select().from(entries)
      .where(eq(entries.familyCode, familyCode.toUpperCase()))
      .orderBy(desc(entries.timestamp));
  }

  async addEntry(entry: InsertEntry): Promise<Entry> {
    const created = await db.insert(entries).values({
      ...entry,
      familyCode: entry.familyCode.toUpperCase(),
    }).returning();
    return created[0];
  }

  async deleteEntry(id: string): Promise<void> {
    await db.delete(entries).where(eq(entries.id, id));
  }
}

export const storage = new DbStorage();
