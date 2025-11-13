"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { InlineMath } from "react-katex"
import "katex/dist/katex.min.css"

export default function QuizPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        {/* Header with Timer */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 md:gap-4">
            <Link href="/course/lesson/power-rule">
              <Button variant="outline" className="rounded-xl border-2 h-10 px-3 md:px-4 text-sm">
                ← Back
              </Button>
            </Link>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Quiz Time!</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-[#FFC800] text-white px-5 py-2 rounded-2xl shadow-lg">
              <span className="font-mono text-lg font-bold">0:58</span>
            </div>
            <img
              src="/regular-mode.png"
              alt="Mascot"
              className="w-14 h-14 object-contain hidden lg:block"
            />
          </div>
        </div>

        {/* Question Number Badge */}
        <div className="flex items-center gap-3 mb-5">
          <div className="bg-primary text-white px-5 py-2 rounded-full font-bold text-base shadow-lg">
            Question 1 of 5
          </div>
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: '20%' }}></div>
          </div>
        </div>

        {/* Question Instruction Card */}
        <div className="bg-[#58CC02] border-2 border-[#58CC02] shadow-lg rounded-3xl p-5 mb-4 text-white">
          <h2 className="text-xl font-bold mb-2">
            Interactive Application
          </h2>
          <p className="text-sm leading-relaxed">
            The function <InlineMath math="f(x)" /> is shown in the graph below.
            Adjust the tangent line's slope using the slider to match the derivative{" "}
            <InlineMath math="f'(2)" />.
          </p>
        </div>

        {/* Interactive Graph Card */}
        <div className="bg-[#1CB0F6] rounded-3xl p-6 shadow-lg text-white mb-4">
          <h3 className="text-xl font-bold mb-4">
            <InlineMath math="f(x)" /> with Tangent Line at <InlineMath math="x=2" />
          </h3>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 min-h-[400px] flex flex-col items-center justify-center border-2 border-white/20">
            <img
              src="/regular-mode.png"
              alt="Graph"
              className="w-40 h-40 object-contain opacity-40 mb-4"
            />
            <p className="text-center text-sm text-white/80">
              Interactive graph coming soon!
            </p>
          </div>
        </div>

        {/* Slider Section Card */}
        <div className="bg-white border-2 shadow-lg rounded-3xl p-5 mb-4">
          <h3 className="text-base font-bold text-foreground mb-4">
            Set the Slope <InlineMath math="f'(2)" />
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">-5</span>
              <div className="bg-primary text-white px-6 py-3 rounded-2xl shadow-lg">
                <span className="text-3xl font-bold">1.0</span>
              </div>
              <span className="text-sm font-medium text-muted-foreground">+5</span>
            </div>
            <Slider
              defaultValue={[50]}
              max={100}
              step={1}
              className="w-full"
              disabled
            />
          </div>
        </div>

        {/* Helper Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <button
            disabled
            className="bg-[#FFC800] hover:bg-[#FFC800]/90 text-white font-semibold py-2.5 px-5 rounded-2xl shadow-lg border-2 border-[#FFC800] transition-transform hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
          >
            Need a Hint?
          </button>
          <button
            disabled
            className="bg-[#CE82FF] hover:bg-[#CE82FF]/90 text-white font-semibold py-2.5 px-5 rounded-2xl shadow-lg border-2 border-[#CE82FF] transition-transform hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
          >
            Common Mistakes
          </button>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1 h-12 text-base rounded-2xl border-2 font-semibold"
            disabled
          >
            ← Previous
          </Button>
          <Button
            className="flex-1 h-12 bg-[#58CC02] hover:bg-[#58CC02]/90 text-white text-base rounded-2xl font-bold shadow-lg"
            disabled
          >
            Check Answer →
          </Button>
        </div>

        {/* Progress Indicator */}
        <div className="mt-5 grid grid-cols-5 gap-2">
          <div className="h-2 bg-[#58CC02] rounded-full"></div>
          <div className="h-2 bg-muted rounded-full"></div>
          <div className="h-2 bg-muted rounded-full"></div>
          <div className="h-2 bg-muted rounded-full"></div>
          <div className="h-2 bg-muted rounded-full"></div>
        </div>
      </div>
    </div>
  )
}
