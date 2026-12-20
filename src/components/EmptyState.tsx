import { EmptyIcon } from "./Icons"

export function EmptyState({
 message
}: {
 message: string
}) {
 return (
  <div className="flex flex-col items-center justify-center h-dvh fixed top-0 w-full overflow-hidden -z-10">
   <EmptyIcon className="size-72" />
   <p className="text-slate-800 dark:text-slate-100 text-center mt-4">{message}</p>
  </div>
 )
}