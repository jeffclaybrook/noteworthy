import { pgTable, index, text, timestamp, uuid } from "drizzle-orm/pg-core"
import { relations } from "drizzle-orm"
import { user } from "./user"

export const note = pgTable("note", {
 id: uuid("id").primaryKey().defaultRandom(),
 userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
 title: text("title").notNull(),
 description: text("description"),
 createdAt: timestamp("created_at").notNull().defaultNow(),
 updatedAt: timestamp("updated_at").notNull().defaultNow()
}, (table) => [
 index("note_user_id_idx").on(table.userId),
 index("note_title_idx").on(table.title)
])

export const noteRelations = relations(
 note,
 ({ one }) => ({
  user: one(user, {
   fields: [note.userId],
   references: [user.id]
  })
 })
)

export type NoteType = typeof note.$inferSelect