import { cookies } from "next/headers"
import { getNotes } from "@/lib/queries/note"
import { type ViewMode } from "@/types/types"
import { NotesClient } from "./_client"

export default async function Notes() {
 const notes = await getNotes()
 const stored = (await cookies()).get("viewMode")?.value
 const initialView: ViewMode = stored === "list" ? "list" : "grid"

 return (
  <NotesClient notes={notes} initialView={initialView} />
 )
}