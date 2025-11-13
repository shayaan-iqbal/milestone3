import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"

export default function SubjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-3">Browse Subjects</h1>
            <p className="text-muted-foreground text-base md:text-xl">Explore all available courses and start learning today</p>
          </div>
          <img
            src="/regular-mode.png"
            alt="Mascot"
            className="w-28 h-28 object-contain hidden lg:block"
          />
        </div>

        <div className="mb-8">
          <Input
            placeholder="Search for a course..."
            className="h-12 text-base rounded-xl border-2 bg-white"
            disabled
          />
        </div>

        <div className="flex gap-3 mb-8">
          <Button className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl h-11 px-6">
            All
          </Button>
          <Button variant="outline" className="font-semibold rounded-xl border-2 h-11 px-6" disabled>
            Math
          </Button>
          <Button variant="outline" className="font-semibold rounded-xl border-2 h-11 px-6" disabled>
            Science
          </Button>
        </div>

        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">All Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/course/ap-calculus">
              <div className="bg-[#58CC02] rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all cursor-pointer hover:-translate-y-1 h-64 flex flex-col justify-between relative overflow-hidden">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">AP Calculus AB</h3>
                  <p className="text-white/90 text-sm md:text-base leading-relaxed">
                    Master limits, derivatives, and integrals for the AP exam.
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white font-semibold text-sm uppercase tracking-wide">Continue →</span>
                  <img
                    src="/regular-mode.png"
                    alt="Mascot"
                    className="w-20 h-20 object-contain opacity-40"
                  />
                </div>
              </div>
            </Link>

            <div className="bg-[#1CB0F6] rounded-3xl p-6 md:p-8 shadow-lg h-64 flex flex-col justify-between relative overflow-hidden opacity-60 cursor-not-allowed">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Physics 101</h3>
                <p className="text-white/90 text-sm md:text-base leading-relaxed">
                  Introduction to Classical Mechanics and motion.
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white font-semibold text-sm uppercase tracking-wide">Locked</span>
                <img
                  src="/regular-mode.png"
                  alt="Mascot"
                  className="w-20 h-20 object-contain opacity-30"
                />
              </div>
            </div>

            <div className="bg-[#CE82FF] rounded-3xl p-6 md:p-8 shadow-lg h-64 flex flex-col justify-between relative overflow-hidden opacity-60 cursor-not-allowed">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">AP Chemistry</h3>
                <p className="text-white/90 text-sm md:text-base leading-relaxed">
                  Study chemical reactions and laboratory techniques.
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white font-semibold text-sm uppercase tracking-wide">Locked</span>
                <img
                  src="/regular-mode.png"
                  alt="Mascot"
                  className="w-20 h-20 object-contain opacity-30"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground text-lg mb-6">Can't find what you're looking for?</p>
          <Button variant="outline" className="rounded-xl border-2 px-8 h-12 font-semibold text-base" disabled>
            Request a Course
          </Button>
        </div>
      </div>
    </div>
  )
}
