import { LoadingIcon } from "./Icons"

export function Loader() {
 return (
  <div className="flex flex-col items-center justify-center h-dvh">
   <LoadingIcon className="size-16 text-slate-600 dark:text-slate-300 animate-spin" />
   <p className="text-slate-800 dark:text-slate-100 text-center mt-4 animate-pulse">Loading notes...</p>
  </div>
 )
}