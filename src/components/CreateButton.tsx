"use client"

import { useMediaQuery } from "usehooks-ts"
import { cn } from "@/lib/utils"
import { Button } from "./ui/button"
import { AddIcon } from "./Icons"

type CreateButtonProps = {
 onClick: () => void
}

export function CreateButton({
 onClick
}: CreateButtonProps) {
 const isMobile = useMediaQuery("(max-width: 1024px)", {
  initializeWithValue: false
 })

 return (
  <Button
   type="button"
   size={isMobile ? "sm" : "lg"}
   aria-label="Create note"
   onClick={onClick}
   className={cn(
    "fixed bottom-6 right-6 z-50 shadow-lg rounded-lg lg:px-4",
    isMobile ? "h-14 w-14" : "h-12"
   )}
  >
   <AddIcon className="size-6" />
   <span className={cn(isMobile ? "hidden" : "inline-block")}>Create</span>
   <span className="sr-only">Create note</span>
  </Button>
 )
}