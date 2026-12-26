import { Atma } from "next/font/google"
import { redirect } from "next/navigation"
import { getOptionalSession } from "@/lib/get-session"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LogoIcon } from "@/components/Icons"
import { ThemeToggle } from "@/components/ThemeToggle"
import Image from "next/image"
import Link from "next/link"

export const instant = false

const atma = Atma({
 weight: ["400", "600"]
})

export default async function Home() {
 const session = await getOptionalSession()

 if (session) {
  redirect("/notes")
 }

 return (
  <>
   <header className="flex items-center justify-between gap-2 fixed top-0 left-0 w-full p-2 lg:px-4 z-50">
    <Link
     href={"/"}
     className="flex items-center gap-1 text-slate-800 dark:text-slate-100"
    >
     <LogoIcon className="size-6" />
     <span className={cn("text-lg", atma.className)}>Noteworthy</span>
    </Link>
    <div className="flex items-center justify-end gap-3">
     <ThemeToggle />
     <Button
      type="button"
      variant="outline"
      asChild
     >
      <Link href={"/auth/sign-in"}>Sign in</Link>
     </Button>
    </div>
   </header>
   <main className="flex flex-col items-center justify-center gap-10 h-dvh px-2 lg:px-4">
    <Image
     src={"/logo.png"}
     alt="Noteworthy logo"
     width={200}
     height={200}
     loading="eager"
     className="rounded-xl object-cover"
    />
    <h1 className="text-slate-800 dark:text-slate-100 text-center text-2xl lg:text-4xl font-light">
     Simple note taking with <strong className={cn("font-semibold text-[#4c5d87]", atma.className)}>Noteworthy</strong>
    </h1>
    <Button
     type="button"
     className="h-11 w-xs"
     asChild
    >
     <Link href={"/auth/sign-up"}>Sign up</Link>
    </Button>
   </main>
  </>
 )
}