import { z } from "zod"

export const noteSchema = z.object({
 title: z.string(),
 description: z.optional(z.string())
})

export type NoteInput = z.infer<typeof noteSchema>
export type NoteFormValues = z.infer<typeof noteSchema>