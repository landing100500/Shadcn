import { pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const membersshipEnum = pgEnum("membership", ["free", "pro"]);

export const profilesTable = pgTable("profiles", {
    userId: text("user_id").primaryKey(),
    membership: membersshipEnum("membership").notNull().default("free"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type InsertProfile = typeof profilesTable.$inferInsert;
export type SelectProfile = typeof profilesTable.$inferSelect;
