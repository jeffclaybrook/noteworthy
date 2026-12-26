export type ViewMode = "grid" | "list"

export type SortOrder = "newest" | "oldest"

export type NoteItem = {
 id: string
 title: string
 description: string | null
}