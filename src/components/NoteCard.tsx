import { type NoteType } from "@/drizzle/schema"
import { formatDate } from "@/lib/formatters"
import { Badge } from "./ui/badge"

type NoteCardProps = {
 note: NoteType
 onClick: (note: NoteType) => void
}

export function NoteCard({
 note,
 onClick
}: NoteCardProps) {
 return (
  <div
   onClick={() => onClick(note)}
   className="space-y-1 p-3 rounded-lg ring-1 ring-foreground/10 transition-shadow cursor-pointer duration-200 shadow-none hover:shadow-md break-inside-avoid mb-2 lg:mb-4"
  >
   <h2 className="font-heading text-base leading-normal font-medium">{note.title}</h2>
   <p className="text-sm text-muted-foreground line-clamp-7">{note.description}</p>
   <div className="flex items-center justify-end mt-1.25">
    <Badge variant="secondary">{formatDate(note.updatedAt)}</Badge>
   </div>
  </div>
 )
}