"use server"

import { revalidatePath } from "next/cache"
import { and, eq } from "drizzle-orm"
import { db } from "@/drizzle/db"
import { note } from "@/drizzle/schema"
import { getSession } from "@/lib/get-session"
import { encryptNote, decryptNote } from "@/lib/encryption"
import { noteSchema, type NoteInput } from "@/schema/note"

export async function createNote(input: NoteInput) {
 const session = await getSession()

 if (!session) {
  throw new Error("Unauthorized")
 }

 const data = noteSchema.parse(input)

 const [created] = await db
  .insert(note)
  .values({
   userId: session.user.id,
   ...encryptNote(data)
  })
  .returning()

 revalidatePath("/")

 return decryptNote(created)
}

export async function updateNote(
 noteId: string,
 input: NoteInput
) {
 const session = await getSession()

 if (!session) {
  throw new Error("Unauthorized")
 }

 const data = noteSchema.parse(input)

 const [updated] = await db
  .update(note)
  .set({
   ...encryptNote(data),
   updatedAt: new Date()
  })
  .where(
   and(
    eq(note.id, noteId),
    eq(note.userId, session.user.id)
   )
  )
  .returning()

 if (!updated) {
  throw new Error("Note not found")
 }

 revalidatePath("/")

 return decryptNote(updated)
}

export async function deleteNote(noteId: string) {
 const session = await getSession()

 if (!session) {
  throw new Error("Unauthorized")
 }

 await db
  .delete(note)
  .where(
   and(
    eq(note.id, noteId),
    eq(note.userId, session.user.id)
   )
  )

 revalidatePath("/")
}