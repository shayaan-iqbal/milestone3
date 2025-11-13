"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { InlineMath, BlockMath } from "react-katex"
import "katex/dist/katex.min.css"

export default function LessonPage() {
  // State for lesson navigation
  const [currentLesson, setCurrentLesson] = useState(3) // Start at lesson 3 (Power Rule)
  const totalLessons = 16

  // Calculate progress percentage
  const progressPercentage = Math.round((currentLesson / totalLessons) * 100)

  // TODO: Replace with actual lesson data
  const lessonTitle = "The Power Rule"

  // Navigation handlers
  const handlePreviousLesson = () => {
    if (currentLesson > 1) {
      setCurrentLesson(currentLesson - 1)
      // TODO: Load previous lesson content
    }
  }

  const handleNextLesson = () => {
    if (currentLesson < totalLessons) {
      setCurrentLesson(currentLesson + 1)
      // TODO: Load next lesson content
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">{lessonTitle}</h1>
          <img
            src="/regular-mode.png"
            alt="Mascot"
            className="w-20 h-20 object-contain hidden lg:block"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-1 space-y-5">
            {/* Main Concept Card */}
            <div className="bg-[#58CC02] rounded-3xl p-6 shadow-lg text-white">
              <h2 className="text-2xl font-bold mb-3">What is it?</h2>
              <p className="text-base leading-relaxed mb-4 text-white/95">
                The Power Rule is the backbone of differentiation. For any function{" "}
                <InlineMath math="f(x) = x^n" />, the derivative is{" "}
                <InlineMath math="f'(x) = nx^{(n-1)}" />.
              </p>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border-2 border-white/20">
                <BlockMath math="f(x) = x^n \quad \Rightarrow \quad f'(x) = nx^{(n-1)}" />
              </div>
            </div>

            {/* Examples Card */}
            <div className="bg-white border-2 shadow-lg rounded-3xl p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Quick Examples</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-[#58CC02]/5 rounded-2xl border-2 border-[#58CC02]/20">
                  <div className="bg-[#58CC02] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-base flex-shrink-0">
                    1
                  </div>
                  <div className="flex-1">
                    <p className="text-base">
                      <InlineMath math="f(x) = x^3" /> → <InlineMath math="f'(x) = 3x^2" />
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#1CB0F6]/5 rounded-2xl border-2 border-[#1CB0F6]/20">
                  <div className="bg-[#1CB0F6] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-base flex-shrink-0">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="text-base">
                      <InlineMath math="f(x) = x^{1/2}" /> → <InlineMath math="f'(x) = \frac{1}{2}x^{-1/2}" />
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#CE82FF]/5 rounded-2xl border-2 border-[#CE82FF]/20">
                  <div className="bg-[#CE82FF] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-base flex-shrink-0">
                    3
                  </div>
                  <div className="flex-1">
                    <p className="text-base">
                      <InlineMath math="f(x) = x^{-2}" /> → <InlineMath math="f'(x) = -2x^{-3}" />
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Points Card */}
            <div className="bg-[#FF4B4B] rounded-3xl p-6 shadow-lg text-white">
              <h2 className="text-2xl font-bold mb-4">Remember This!</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-xl">✓</span>
                  <p className="text-base leading-relaxed">
                    Bring down the exponent as a coefficient
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl">✓</span>
                  <p className="text-base leading-relaxed">
                    Subtract 1 from the exponent
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl">✓</span>
                  <p className="text-base leading-relaxed">
                    Works for any real number n
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 pt-2">
              <Button
                variant="outline"
                className="flex-1 h-12 text-sm rounded-xl border-2 font-semibold"
                onClick={handlePreviousLesson}
                disabled={currentLesson === 1}
              >
                ← Previous
              </Button>
              <Button
                className="flex-1 h-12 bg-primary hover:bg-primary/90 text-white text-sm rounded-xl font-bold"
                onClick={handleNextLesson}
                disabled={currentLesson === totalLessons}
              >
                {currentLesson === totalLessons ? "Complete" : "Next →"}
              </Button>
            </div>
          </div>

          {/* Right Column - Visual Demo with Topics and Progress Below */}
          <div className="lg:col-span-2 space-y-5">
            {/* Interactive Demo Placeholder */}
            <div className="bg-[#1CB0F6] rounded-3xl p-6 shadow-lg text-white">
              <h3 className="text-xl font-bold mb-4">Visual Demo</h3>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 min-h-[695px] flex flex-col items-center justify-center border-2 border-white/20">
                {/* TODO: Replace with actual interactive visualization */}
                <img
                  src="/regular-mode.png"
                  alt="Demo"
                  className="w-40 h-40 object-contain opacity-40 mb-4"
                />
                <div className="text-center">
                  <p className="text-sm text-white/80 mb-4">
                    TODO: Implement interactive visualization here
                  </p>
                  <p className="text-xs text-white/60">
                    Suggested: Animated graph showing how the power rule works
                    <br />
                    - Display function f(x) = x^n
                    <br />
                    - Show tangent lines at various points
                    <br />
                    - Animate the transformation from f(x) to f'(x)
                  </p>
                </div>
              </div>
            </div>

            {/* Topics and Progress Side by Side */}
            <div className="grid grid-cols-2 gap-4">
              {/* Tags */}
              <div className="bg-white border-2 shadow-lg rounded-3xl p-4">
                <h3 className="text-sm font-bold text-foreground mb-2">Topics</h3>
                <div className="flex flex-wrap gap-1.5">
                  <Badge className="bg-primary text-white px-2 py-0.5 text-xs">Derivatives</Badge>
                  <Badge className="bg-[#58CC02] text-white px-2 py-0.5 text-xs">AP Calc</Badge>
                  <Badge className="bg-[#1CB0F6] text-white px-2 py-0.5 text-xs">Fundamental</Badge>
                </div>
              </div>

              {/* Progress Card - Now Dynamic */}
              <div className="bg-white border-2 shadow-lg rounded-3xl p-4">
                <h3 className="text-sm font-bold text-foreground mb-2">Your Progress</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">Lesson {currentLesson} of {totalLessons}</span>
                    <span className="text-primary font-bold">{progressPercentage}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
