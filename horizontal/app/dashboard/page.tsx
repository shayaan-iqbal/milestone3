"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          <div className="flex-1 space-y-6">
            <div className="bg-white border-2 shadow-lg rounded-3xl p-6 md:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-3">Welcome back, Alex!</h1>
                  <p className="text-muted-foreground text-base md:text-xl">You're doing amazing! Keep that momentum going.</p>
                </div>
                <img
                  src="/regular-mode.png"
                  alt="Mascot"
                  className="w-32 h-32 object-contain hidden lg:block"
                />
              </div>
            </div>

            <Card className="border-2 shadow-lg rounded-3xl overflow-hidden">
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="flex-1">
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">AP Calculus</h2>
                    <p className="text-base mb-5 font-medium text-muted-foreground">Limits, derivatives, and integrals</p>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-[#1CB0F6] text-white px-4 py-2 rounded-xl shadow-md">
                        <span className="text-sm font-bold">12/16 lessons</span>
                      </div>
                      <div className="bg-[#58CC02] text-white px-4 py-2 rounded-xl shadow-md">
                        <span className="text-sm font-bold">85% average</span>
                      </div>
                    </div>
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white bg-[#1CB0F6] px-3 py-1 rounded-full">NEXT</span>
                          <span className="text-sm font-bold text-foreground">Derivatives - The Power Rule</span>
                        </div>
                        <span className="text-sm font-bold text-primary animate-pulse">75% complete</span>
                      </div>
                      <Progress value={75} className="h-3" />
                    </div>
                    <div className="flex gap-3">
                      <Link href="/course/lesson/power-rule">
                        <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-5 text-base rounded-xl">
                          Continue Learning
                        </Button>
                      </Link>
                      <Link href="/course/ap-calculus">
                        <Button variant="outline" className="font-medium px-6 py-5 text-base rounded-xl border-2">
                          View Course
                        </Button>
                      </Link>
                    </div>
                  </div>

                  <div className="bg-[#FF4B4B] text-white rounded-2xl p-6 lg:w-64 flex flex-col justify-center">
                    <h3 className="text-xl md:text-2xl font-bold mb-4">Current Streak</h3>
                    <div className="flex items-center gap-3">
                      <span className="text-4xl md:text-5xl">🔥</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl md:text-5xl font-bold">5</span>
                        <span className="text-xl md:text-2xl font-semibold">days</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#58CC02] text-white rounded-3xl p-6 md:p-8 shadow-lg border-2 border-[#58CC02]">
                <h3 className="text-2xl md:text-3xl font-bold mb-3">Lessons Completed</h3>
                <p className="text-white/90 mb-6 text-sm md:text-base">You're making great progress through the course!</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl md:text-6xl font-bold">12</span>
                  <span className="text-2xl md:text-3xl font-semibold">/16</span>
                </div>
                <div className="mt-4">
                  <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                    <div className="bg-white h-full rounded-full" style={{ width: '75%' }}></div>
                  </div>
                  <p className="text-sm mt-2 text-white/90">75% complete</p>
                </div>
              </div>

              <div className="bg-[#1CB0F6] text-white rounded-3xl p-6 md:p-8 shadow-lg border-2 border-[#1CB0F6]">
                <h3 className="text-2xl md:text-3xl font-bold mb-3">Quiz Average</h3>
                <p className="text-white/90 mb-6 text-sm md:text-base">You're performing above the target!</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl md:text-6xl font-bold">85</span>
                  <span className="text-2xl md:text-3xl font-semibold">%</span>
                </div>
                <div className="mt-4">
                  <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                    <div className="bg-white h-full rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  <p className="text-sm mt-2 text-white/90">Above 80% target</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block w-80 space-y-4">
            <h2 className="text-2xl font-bold mb-4">My Courses</h2>

            <Link href="/course/ap-calculus">
              <div className="bg-[#58CC02] rounded-2xl p-6 shadow-lg cursor-pointer border-2 border-[#58CC02]">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">AP Calculus</h3>
                  <Badge className="bg-white text-[#58CC02] font-bold text-xs">75%</Badge>
                </div>
                <p className="text-white text-sm mb-4 font-medium">Limits and derivatives</p>
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm font-bold uppercase tracking-wide">CONTINUE →</span>
                  <img
                    src="/regular-mode.png"
                    alt="Mascot"
                    className="w-12 h-12 object-contain opacity-40"
                  />
                </div>
              </div>
            </Link>

            <div className="bg-[#1CB0F6] rounded-2xl p-6 shadow-lg opacity-60 cursor-not-allowed">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-bold text-white">Physics 101</h3>
                <Badge className="bg-white/20 text-white font-semibold text-xs">Locked</Badge>
              </div>
              <p className="text-white/90 text-sm mb-3">Classical Mechanics</p>
              <div className="flex items-center justify-between">
                <span className="text-white/80 text-xs font-semibold uppercase tracking-wide">Locked</span>
                <img
                  src="/regular-mode.png"
                  alt="Mascot"
                  className="w-12 h-12 object-contain opacity-20"
                />
              </div>
            </div>

            <div className="bg-[#CE82FF] rounded-2xl p-6 shadow-lg opacity-60 cursor-not-allowed">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-bold text-white">AP Chemistry</h3>
                <Badge className="bg-white/20 text-white font-semibold text-xs">Locked</Badge>
              </div>
              <p className="text-white/90 text-sm mb-3">Reactions & compounds</p>
              <div className="flex items-center justify-between">
                <span className="text-white/80 text-xs font-semibold uppercase tracking-wide">Locked</span>
                <img
                  src="/regular-mode.png"
                  alt="Mascot"
                  className="w-12 h-12 object-contain opacity-20"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
