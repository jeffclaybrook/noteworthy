"use client"

import { useState } from "react"
import { type NoteType } from "@/drizzle/schema"
import { type ViewMode, type SortOrder } from "@/types/types"
import { BottomSheet } from "@/components/BottomSheet"
import { CreateButton } from "@/components/CreateButton"
import { EmptyState } from "@/components/EmptyState"
import { Header } from "@/components/Header"
import { NoteForm } from "@/components/NoteForm"
import { NotesList } from "@/components/NotesList"
import { ThemeToggle } from "@/components/ThemeToggle"
import { UserButton } from "@/components/UserButton"

type NotesClientProps = {
 notes: NoteType[]
 initialView: ViewMode
 initialSort: SortOrder
}

export function NotesClient({
 notes,
 initialView,
 initialSort
}: NotesClientProps) {
 const [view, setView] = useState<ViewMode>(initialView)
 const [sort, setSort] = useState<SortOrder>(initialSort)
 const [selectedNote, setSelectedNote] = useState<NoteType | null>(null)
 const [query, setQuery] = useState<string>("")
 const [sheetOpen, setSheetOpen] = useState<boolean>(false)

 const onToggleView = () => {
  const next: ViewMode = view === "grid" ? "list" : "grid"
  setView(next)
  document.cookie = `viewMode=${next}; path=/; max-age=31536000; samesite=lax`
 }

 const onToggleSort = () => {
  const next: SortOrder = sort === "newest" ? "oldest" : "newest"
  setSort(next)
  document.cookie = `sortOrder=${next}; path=/; max-age=31536000; samesite=lax`
 }

 const sortedNotes = [...notes].sort((a, b) => {
  const diff = new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  return sort === "newest" ? diff : -diff
 })

 const filteredNotes = sortedNotes.filter(note =>
  note.title?.toLowerCase().includes(query.toLowerCase()) ||
  note.description?.toLowerCase().includes(query.toLowerCase())
 )

 const openCreateSheet = () => {
  setSelectedNote(null)
  setSheetOpen(true)
 }

 const openEditSheet = (note: NoteType) => {
  setSelectedNote(note)
  setSheetOpen(true)
 }

 return (
  <>
   {notes.length === 0 ? (
    <>
     <header className="flex items-center justify-end gap-2 fixed top-0 left-0 w-full p-2 lg:px-4 z-50">
      <ThemeToggle />
      <UserButton />
     </header>
     <EmptyState message={"You haven't created any notes yet."} />
    </>
   ) : (
    <>
     <Header
      onSearch={setQuery}
      view={view}
      sort={sort}
      onToggleView={onToggleView}
      onToggleSort={onToggleSort}
     />
     {filteredNotes.length === 0 ? (
      <EmptyState message="No matching notes found." />
     ) : (
      <NotesList
       notes={filteredNotes}
       view={view}
       onClick={openEditSheet}
      />
     )}
    </>
   )}
   <CreateButton onClick={openCreateSheet} />
   <BottomSheet isOpen={sheetOpen} onClose={() => setSheetOpen(false)}>
    <NoteForm
     note={selectedNote || undefined}
     onClose={() => {
      setSheetOpen(false)
      setSelectedNote(null)
     }}
    />
   </BottomSheet>
  </>
 )
}