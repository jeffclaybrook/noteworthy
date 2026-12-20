import { type NoteType } from "@/drizzle/schema"
import { formatDate } from "@/lib/formatters"
import { Badge } from "./ui/badge"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card"

type NoteCardProps = {
 note: NoteType
 onClick: (note: NoteType) => void
}

export function NoteCard({
 note,
 onClick
}: NoteCardProps) {
 return (
  <Card
   onClick={() => onClick(note)}
   className="transition-shadow cursor-pointer duration-200 shadow-none hover:shadow-md break-inside-avoid mb-2 lg:mb-4"
  >
   <CardHeader>
    <CardTitle>{note.title}</CardTitle>
    <CardDescription>{note.description}</CardDescription>
   </CardHeader>
   <CardFooter>
    <Badge variant="secondary">{formatDate(note.updatedAt)}</Badge>
   </CardFooter>
  </Card>
 )
}