import { formatDistanceToNow } from "date-fns"

export function formatDate(date: Date) {
 return formatDistanceToNow(new Date(date), { addSuffix: true })
}

export function formatInitials(name: string) {
 if (!name) {
  return
 }

 return name
  .split(" ")
  .map((part) => part.charAt(0))
  .join("")
}