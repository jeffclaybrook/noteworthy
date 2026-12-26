"use client"

import { ChangeEvent, useEffect, useState } from "react"
import { Atma } from "next/font/google"
import { useDebouncedCallback } from "use-debounce"
import { cn } from "@/lib/utils"
import { type ViewMode, type SortOrder } from "@/types/types"
import { Input } from "./ui/input"
import { LogoIcon, SearchIcon } from "./Icons"
import { SortToggle } from "./SortToggle"
import { ThemeToggle } from "./ThemeToggle"
import { UserButton } from "./UserButton"
import { ViewToggle } from "./ViewToggle"
import Link from "next/link"

const atma = Atma({
 weight: ["400"]
})

type HeaderProps = {
 view: ViewMode
 sort: SortOrder
 onToggleView: () => void
 onToggleSort: () => void
 onSearch: (query: string) => void
}

export function Header({
 view,
 sort,
 onToggleView,
 onToggleSort,
 onSearch
}: HeaderProps) {
 const [query, setQuery] = useState<string>("")
 const [scrolled, setScrolled] = useState<boolean>(false)

 const debouncedSearch = useDebouncedCallback((value: string) => {
  onSearch(value.trim().toLowerCase())
 }, 300)

 const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
  const value = e.target.value
  setQuery(value)
  debouncedSearch(value)
 }

 useEffect(() => {
  const handleScroll = () => {
   setScrolled(window.scrollY > 0)
  }

  window.addEventListener("scroll", handleScroll)
  return () => window.removeEventListener("scroll", handleScroll)
 }, [])

 return (
  <header
   className={cn(
    "flex items-center justify-between gap-2 fixed top-0 left-0 w-full p-2 lg:px-4 bg-background/95 z-50 transition-shadow duration-200",
    scrolled ? "shadow-sm" : "shadow-none"
   )}
  >
   <div className="hidden lg:flex flex-1">
    <Link
     href={"/notes"}
     className="flex items-center gap-1 text-slate-800 dark:text-slate-100"
     prefetch
    >
     <LogoIcon className="size-6" />
     <span className={cn("text-lg", atma.className)}>Noteworthy</span>
    </Link>
   </div>
   <div className="flex items-center max-w-xl w-full lg:mx-auto rounded-full bg-card border pl-4 pr-2">
    <SearchIcon className="size-6 text-slate-800 dark:text-slate-100 pointer-events-none" />
    <Input
     type="text"
     placeholder="Search notes..."
     value={query}
     onChange={handleChange}
     className="w-full dark:bg-transparent border-none outline-none shadow-none h-12 focus-visible:ring-0 mr-auto"
    />
    <ViewToggle
     view={view}
     onToggleView={onToggleView}
    />
   </div>
   <div className="flex items-center justify-end gap-3 flex-1 ml-auto">
    <SortToggle
     sort={sort}
     onToggleSort={onToggleSort}
    />
    <ThemeToggle />
    <UserButton />
   </div>
  </header>
 )
}