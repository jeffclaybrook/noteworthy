"use client"

import { AnimatePresence, motion } from "framer-motion"
import { type NoteType } from "@/drizzle/schema"
import { type ViewMode } from "@/types/types"
import { cn } from "@/lib/utils"
import { NoteCard } from "./NoteCard"

type NotesListProps = {
 notes: NoteType[]
 view: ViewMode
 onClick: (note: NoteType) => void
}

export function NotesList({
 notes,
 view = "grid",
 onClick
}: NotesListProps) {
 return (
  <AnimatePresence>
   <motion.section
    initial={{ y: 20, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    transition={{ ease: "easeInOut", duration: 1 }}
    className={cn(
     "mt-16 p-2",
     view === "grid"
      ? "columns-2 lg:columns-4 gap-2 lg:gap-4 lg:px-4"
      : "flex flex-col lg:px-0 max-w-xl w-full mx-auto"
    )}
   >
    {notes.map((note) => (
     <NoteCard
      key={note.id}
      note={note}
      onClick={onClick}
     />
    ))}
   </motion.section>
  </AnimatePresence>
 )
}