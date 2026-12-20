"use client"

import { useEffect, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { createNote, updateNote, deleteNote } from "@/actions/note"
import { noteSchema, type NoteFormValues, type NoteInput } from "@/schema/note"
import { type NoteItem } from "@/types/types"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog"
import { Button } from "./ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { DeleteIcon } from "./Icons"

type NoteFormProps = {
 note?: NoteItem
 onClose?: () => void
}

export function NoteForm({
 note,
 onClose
}: NoteFormProps) {
 const [isPending, startTransition] = useTransition()
 const router = useRouter()
 const isEditing = !!note

 const form = useForm<NoteFormValues, unknown, NoteInput>({
  resolver: zodResolver(noteSchema),
  defaultValues: {
   title: note?.title,
   description: note?.description ?? ""
  }
 })

 useEffect(() => {
  form.reset({
   title: note?.title,
   description: note?.description ?? ""
  })
 }, [note, form.reset, form])

 const onSubmit = (values: NoteInput) => {
  startTransition(async () => {
   try {
    if (isEditing) {
     await updateNote(note.id, values)
     toast.success("Note updated successfully!")
    } else {
     await createNote(values)
     toast.success("Note created successfully!")
    }

    form.reset()
    onClose?.()
   } catch (error) {
    form.setError("root", {
     message:
      error instanceof Error
       ? error.message
       : "Something went wrong. Please try again."
    })

    toast.error("Something went wrong. Please try again.")
   }
  })
 }

 const handleDelete = () => {
  if (!note?.id) {
   return
  }

  startTransition(async () => {
   try {
    await deleteNote(note.id)

    toast.success("Note deleted successfully!")
    onClose?.()
    router.refresh()
   } catch (error) {
    console.error("Error deleting note:", error)
    toast.error("Failed to delete note. Please try again.")
   }
  })
 }

 return (
  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-lg w-full mx-auto">
   <h1 className="text-2xl text-center mb-4">{isEditing ? "Update note" : "Create note"}</h1>
   <FieldGroup>
    <Controller
     control={form.control}
     name="title"
     render={({ field, fieldState }) => (
      <Field data-invalid={fieldState.invalid} className="gap-1.5">
       <FieldLabel htmlFor={field.name}>Title</FieldLabel>
       <Input
        type="text"
        id={field.name}
        placeholder="Title"
        aria-invalid={fieldState.invalid}
        {...field}
       />
       {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
      </Field>
     )}
    />
    <Controller
     control={form.control}
     name="description"
     render={({ field, fieldState }) => (
      <Field data-invalid={fieldState.invalid} className="gap-1.5">
       <FieldLabel htmlFor={field.name}>Description</FieldLabel>
       <Textarea
        id={field.name}
        placeholder="Description"
        aria-invalid={fieldState.invalid}
        className="min-h-28 resize-none"
        {...field}
       />
       {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
      </Field>
     )}
    />
   </FieldGroup>
   {form.formState.errors.root && (
    <p className="text-sm text-destructive">{form.formState.errors.root.message}</p>
   )}
   <div className="flex items-center justify-between gap-2">
    {isEditing && (
     <AlertDialog>
      <AlertDialogTrigger asChild>
       <Button
        type="button"
        variant="destructive"
        className="h-11"
       >
        <DeleteIcon className="size-4" />
        Delete
       </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
       <AlertDialogHeader>
        <AlertDialogTitle>Are you sure you want to delete this note?</AlertDialogTitle>
        <AlertDialogDescription>This action cannot be undone and will permanently delete this note.</AlertDialogDescription>
       </AlertDialogHeader>
       <AlertDialogFooter>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
        <AlertDialogAction
         variant="destructive"
         onClick={handleDelete}
         disabled={isPending}
        >
         <DeleteIcon className="size-4" />
         Delete
        </AlertDialogAction>
       </AlertDialogFooter>
      </AlertDialogContent>
     </AlertDialog>
    )}
    <div className="flex items-center justify-end gap-2 ml-auto">
     <Button
      type="button"
      variant="ghost"
      onClick={onClose}
      className="h-11"
     >
      Cancel
     </Button>
     <Button
      type="submit"
      disabled={isPending}
      className="h-11"
     >
      {isPending
       ? "Saving note..."
       : isEditing
        ? "Save changes"
        : "Create note"
      }
     </Button>
    </div>
   </div>
  </form>
 )
}