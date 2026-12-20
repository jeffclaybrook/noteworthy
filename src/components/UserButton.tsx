"use client"

import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import { formatInitials } from "@/lib/formatters"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Button } from "./ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { Skeleton } from "./ui/skeleton"
import { LogoutIcon } from "./Icons"

export function UserButton() {
 const { data: session, isPending } = authClient.useSession()
 const router = useRouter()

 const handleLogout = async () => {
  await authClient.signOut({
   fetchOptions: {
    onSuccess: () => {
     router.push("/")
     router.refresh()
    }
   }
  })
 }

 if (isPending) {
  return (
   <Skeleton className="size-8 rounded-full" />
  )
 }

 return (
  <DropdownMenu>
   <DropdownMenuTrigger asChild>
    <Button
     type="button"
     variant="ghost"
     size="icon-lg"
    >
     <Avatar>
      <AvatarImage src={session?.user.image || undefined} alt={session?.user.name} />
      <AvatarFallback>{formatInitials(session?.user.name || "")}</AvatarFallback>
     </Avatar>
    </Button>
   </DropdownMenuTrigger>
   <DropdownMenuContent align="end">
    <DropdownMenuGroup>
     <DropdownMenuItem variant="destructive" onClick={handleLogout}>
      <LogoutIcon className="size-4" />
      Sign out
     </DropdownMenuItem>
    </DropdownMenuGroup>
   </DropdownMenuContent>
  </DropdownMenu>
 )
}