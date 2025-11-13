"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"

export function Navbar() {
  const pathname = usePathname()
  const isLockedIn = pathname.includes("/lesson") || pathname.includes("/quiz")

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return pathname === "/dashboard" || pathname === "/"
    }
    return pathname.includes(path)
  }

  return (
    <nav className="bg-white border-b-4 border-[#58CC02] shadow-md">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/dashboard" className="flex items-center space-x-3 group">
            <Image
              src={isLockedIn ? "/lock-in-mode.png" : "/regular-mode.png"}
              alt={isLockedIn ? "Lock-in Mode" : "Regular Mode"}
              width={48}
              height={48}
              className="object-contain"
            />
            <span className="text-2xl font-bold text-foreground">
              Study ACE
            </span>
          </Link>

          <div className="hidden md:flex space-x-2 absolute left-1/2 transform -translate-x-1/2">
            <Link href="/dashboard">
              <Button
                variant="ghost"
                className={`${
                  isActive("/dashboard")
                    ? "bg-[#58CC02] text-white shadow-lg"
                    : "text-foreground hover:bg-[#58CC02]/10 hover:text-[#58CC02]"
                } text-base px-6 py-5 rounded-2xl font-bold border-2 ${
                  isActive("/dashboard") ? "border-[#58CC02]" : "border-transparent"
                }`}
              >
                Home
              </Button>
            </Link>
            <Link href="/subjects">
              <Button
                variant="ghost"
                className={`${
                  isActive("/subjects")
                    ? "bg-[#1CB0F6] text-white shadow-lg"
                    : "text-foreground hover:bg-[#1CB0F6]/10 hover:text-[#1CB0F6]"
                } text-base px-6 py-5 rounded-2xl font-bold border-2 ${
                  isActive("/subjects") ? "border-[#1CB0F6]" : "border-transparent"
                }`}
              >
                Subjects
              </Button>
            </Link>
            <Link href="/settings">
              <Button
                variant="ghost"
                className={`${
                  isActive("/settings")
                    ? "bg-[#CE82FF] text-white shadow-lg"
                    : "text-foreground hover:bg-[#CE82FF]/10 hover:text-[#CE82FF]"
                } text-base px-6 py-5 rounded-2xl font-bold border-2 ${
                  isActive("/settings") ? "border-[#CE82FF]" : "border-transparent"
                }`}
              >
                Settings
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center bg-[#FFC800] text-white px-4 py-2 rounded-2xl shadow-lg border-2 border-[#FFC800]">
              <span className="text-2xl mr-2">🔥</span>
              <span className="font-bold">5</span>
            </div>
            <div className="h-12 w-12 rounded-full bg-[#58CC02] flex items-center justify-center border-2 border-[#58CC02] shadow-lg cursor-pointer hover:scale-110 transition-transform">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
