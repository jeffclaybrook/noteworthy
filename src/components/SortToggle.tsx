import { type SortOrder } from "@/types/types"
import { Button } from "./ui/button"
import { ArrowDownIcon, ArrowUpIcon } from "./Icons"

type SortToggleProps = {
 sort: SortOrder
 onToggleSort: () => void
}

export function SortToggle({
 sort,
 onToggleSort
}: SortToggleProps) {
 return (
  <Button
   type="button"
   variant="ghost"
   size="icon-lg"
   aria-label="Toggle sort"
   onClick={onToggleSort}
  >
   {sort === "newest"
    ? <ArrowDownIcon className="size-6" />
    : <ArrowUpIcon className="size-6" />
   }
   <span className="sr-only">Toggle sort</span>
  </Button>
 )
}