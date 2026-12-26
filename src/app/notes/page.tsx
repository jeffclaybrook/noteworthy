import { cookies } from "next/headers"
import { getNotes } from "@/lib/queries/note"
import { type ViewMode, type SortOrder } from "@/types/types"
import { NotesClient } from "./_client"

export const instant = false

export default async function Notes() {
 const notes = await getNotes()
 const storedView = (await cookies()).get("viewMode")?.value
 const storedSort = (await cookies()).get("sortOrder")?.value
 const initialView: ViewMode = storedView === "list" ? "list" : "grid"
 const initialSort: SortOrder = storedSort === "newest" ? "newest" : "oldest"

 return (
  <NotesClient
   notes={notes}
   initialView={initialView}
   initialSort={initialSort}
  />
 )
}