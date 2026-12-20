import { eq, desc } from "drizzle-orm"
import { db } from "@/drizzle/db"
import { note } from "@/drizzle/schema"
import { getSession } from "../get-session"
import { decryptNote } from "../encryption"

export async function getNotes() {
 const session = await getSession()

 if (!session) {
  throw new Error("Unauthorized")
 }

 const rows = await db
  .select()
  .from(note)
  .where(eq(note.userId, session.user.id))
  .orderBy(desc(note.updatedAt))

 return rows.map(decryptNote)
}