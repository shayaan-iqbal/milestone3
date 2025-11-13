"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"

export function Navbar() {
  const pathname = usePathname()
  const isLockedIn = pathname.includes("/lesson") || pathname.includes("/quiz")

  return (
    <nav className="bg-white border-b-4 border-[#58CC02] shadow-md">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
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
          </div>

          <div className="hidden md:flex space-x-2 absolute left-1/2 transform -translate-x-1/2">
            <Button
              variant="ghost"
              disabled
              className="text-foreground/40 text-base px-6 py-5 rounded-2xl font-bold border-2 border-transparent cursor-not-allowed opacity-50"
            >
              Home
            </Button>
            <Button
              variant="ghost"
              disabled
              className="text-foreground/40 text-base px-6 py-5 rounded-2xl font-bold border-2 border-transparent cursor-not-allowed opacity-50"
            >
              Subjects
            </Button>
            <Button
              variant="ghost"
              disabled
              className="text-foreground/40 text-base px-6 py-5 rounded-2xl font-bold border-2 border-transparent cursor-not-allowed opacity-50"
            >
              Settings
            </Button>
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
