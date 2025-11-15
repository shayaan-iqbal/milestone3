"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import Animation from "@/components/animation"
import PowerRuleGraphs from "@/components/PowerRuleGraphs"
import { InlineMath, BlockMath } from "react-katex"
import "katex/dist/katex.min.css"

type LessonTab = "overview" | "graphs" | "practice"

export default function LessonPage() {
  // State for lesson navigation
  const [currentLesson, setCurrentLesson] = useState(3) // Start at lesson 3 (Power Rule)
  const totalLessons = 16

  // State for mini power-rule activity
  const [exponent, setExponent] = useState<number>(3)
  const [showSteps, setShowSteps] = useState(false)

  // State for which detailed-notes tab is active
  const [activeTab, setActiveTab] = useState<LessonTab>("overview")

  const derivativeMath =
    exponent === 0 ? "f'(x) = 0" : `f'(x) = ${exponent}x^{${exponent - 1}}`

  // Calculate progress percentage
  const progressPercentage = Math.round((currentLesson / totalLessons) * 100)

  const lessonTitle = "The Power Rule"

  const handlePreviousLesson = () => {
    if (currentLesson > 1) {
      setCurrentLesson(currentLesson - 1)
    }
  }

  const handleNextLesson = () => {
    if (currentLesson < totalLessons) {
      setCurrentLesson(currentLesson + 1)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header with short "you will learn" intro */}
        <div className="flex items-start justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">
              {lessonTitle}
            </h1>
            <p className="mt-2 text-sm md:text-base text-muted-foreground max-w-xl">
              In this lesson, you&apos;ll learn how to quickly find the derivative
              of functions like <InlineMath math="x^3" /> or{" "}
              <InlineMath math="x^{1/2}" /> using the Power Rule. We&apos;ll start
              with the main idea, look at a few examples, and then let you
              experiment with the exponent yourself.
            </p>
          </div>
          <img
            src="/regular-mode.png"
            alt="Mascot"
            className="w-20 h-20 object-contain hidden lg:block"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-1 space-y-5">
            {/* Main Concept Card */}
            <div className="bg-[#58CC02] rounded-3xl p-6 shadow-lg text-white">
              <h2 className="text-2xl font-bold mb-3">What is it?</h2>
              <p className="text-base leading-relaxed mb-4 text-white/95">
                The Power Rule is the backbone of differentiation. For any
                function <InlineMath math="f(x) = x^n" />, the derivative is{" "}
                <InlineMath math="f'(x) = nx^{(n-1)}" />. It gives you a fast,
                mechanical way to find how &quot;steep&quot; a power function is at
                any point.
              </p>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border-2 border-white/20">
                <BlockMath math="f(x) = x^n \quad \Rightarrow \quad f'(x) = nx^{(n-1)}" />
              </div>
            </div>

            {/* Examples Card */}
            <div className="bg-white border-2 shadow-lg rounded-3xl p-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Quick Examples
              </h2>
              <p className="text-sm text-muted-foreground mb-3">
                Here are a few common cases. Notice the same pattern every time:
                the exponent comes down in front, and the new exponent is one less.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-[#58CC02]/5 rounded-2xl border-2 border-[#58CC02]/20">
                  <div className="bg-[#58CC02] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-base flex-shrink-0">
                    1
                  </div>
                  <div className="flex-1">
                    <p className="text-base">
                      <InlineMath math="f(x) = x^3" /> →{" "}
                      <InlineMath math="f'(x) = 3x^2" />
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Cubic functions grow quickly, and the derivative{" "}
                      <InlineMath math="\, 3x^2" /> tells you how that growth
                      accelerates as <InlineMath math="x" /> moves away from 0.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#1CB0F6]/5 rounded-2xl border-2 border-[#1CB0F6]/20">
                  <div className="bg-[#1CB0F6] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-base flex-shrink-0">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="text-base">
                      <InlineMath math="f(x) = x^{1/2}" /> →{" "}
                      <InlineMath math="f'(x) = \frac{1}{2}x^{-1/2}" />
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Even roots still follow the same rule. The negative exponent
                      just means the slope gets larger as you move closer to 0.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-[#CE82FF]/5 rounded-2xl border-2 border-[#CE82FF]/20">
                  <div className="bg-[#CE82FF] text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-base flex-shrink-0">
                    3
                  </div>
                  <div className="flex-1">
                    <p className="text-base">
                      <InlineMath math="f(x) = x^{-2}" /> →{" "}
                      <InlineMath math="f'(x) = -2x^{-3}" />
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Negative powers also work. The minus sign in front tells you
                      the function is decreasing, and the higher negative power makes
                      the slope change very quickly near 0.
                    </p>
                  </div>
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

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-2 space-y-5">
            {/* Detailed Notes with Tabs */}
            <div className="bg-[#1CB0F6] rounded-3xl p-6 shadow-lg text-white">
              <h3 className="text-xl font-bold mb-4">Detailed Notes</h3>

              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 lg:p-8 flex flex-col gap-4 border-2 border-white/20">
                {/* Intro text */}
                <p className="text-sm text-slate-700 max-w-2xl text-center mx-auto">
                  The original function <InlineMath math="f(x) = x^n" /> and its
                  derivative <InlineMath math="f'(x)" /> are linked. The derivative
                  tells you how fast the function is changing at each point. Use the
                  tabs below to move between an overview, visual graphs, and a small
                  practice activity.
                </p>

                {/* Tab switcher */}
                <div className="flex items-center justify-center">
                  <div className="inline-flex bg-muted rounded-full p-1 gap-1 text-xs sm:text-sm">
                    <button
                      type="button"
                      onClick={() => setActiveTab("overview")}
                      className={`px-3 sm:px-4 py-1.5 rounded-full font-medium transition ${
                        activeTab === "overview"
                          ? "bg-white shadow text-slate-900"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("graphs")}
                      className={`px-3 sm:px-4 py-1.5 rounded-full font-medium transition ${
                        activeTab === "graphs"
                          ? "bg-white shadow text-slate-900"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Graphs
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("practice")}
                      className={`px-3 sm:px-4 py-1.5 rounded-full font-medium transition ${
                        activeTab === "practice"
                          ? "bg-white shadow text-slate-900"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Try it
                    </button>
                  </div>
                </div>

                {/* TAB CONTENT */}
                {activeTab === "overview" && (
                  <div className="flex flex-col gap-4">
                    <div className="bg-white rounded-3xl p-4 lg:p-6 self-center">
                      <Animation />
                    </div>
                    <div className="bg-white rounded-3xl border p-4 text-sm text-slate-700">
                      <p className="mb-2">
                        The Power Rule takes a function like{" "}
                        <InlineMath math="f(x) = x^n" /> and gives you a quick way to
                        find its derivative:{" "}
                        <InlineMath math="f'(x) = nx^{(n-1)}" />.
                      </p>
                      <p className="mb-2">
                        The exponent becomes the new coefficient, and the exponent
                        itself drops by 1. This pattern works for positive powers,
                        negative powers, and even fractional ones (as long as the
                        function is defined there).
                      </p>
                      <p>
                        In the next tabs, you&apos;ll see how this shows up in graphs
                        and then try it yourself with different exponents.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "graphs" && (
                  <div className="flex flex-col gap-4">
                    <div className="w-full bg-white rounded-3xl p-4 lg:p-6 shadow border">
                      <h4 className="text-xl font-bold text-black mb-3">
                        Function vs Derivative (Graphs)
                      </h4>
                      <p className="text-xs text-slate-600 mb-3">
                        When the graph of <InlineMath math="f(x)" /> is going uphill,
                        the derivative <InlineMath math="f'(x)" /> is positive. When it
                        is going downhill, <InlineMath math="f'(x)" /> is negative. At
                        flat spots (horizontal tangents), the derivative is 0. The
                        Power Rule gives you an exact formula for that slope at every
                        point.
                      </p>
                      <PowerRuleGraphs />
                    </div>
                  </div>
                )}

                {activeTab === "practice" && (
                  <div className="flex flex-col gap-4">
                    <Card className="w-full">
                      <CardHeader>
                        <CardTitle className="text-lg">
                          Try It Yourself: Apply the Power Rule
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4 text-sm">
                        <p className="text-muted-foreground">
                          Start with <InlineMath math="n = 3" />, then try{" "}
                          <InlineMath math="n = 1/2" /> and{" "}
                          <InlineMath math="n = -2" />. Watch how the derivative
                          formula changes, but the pattern stays the same: multiply by
                          the exponent, then lower the exponent by 1.
                        </p>

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                          <label
                            htmlFor="exponent"
                            className="text-sm font-medium w-fit"
                          >
                            Exponent (n):
                          </label>
                          <input
                            id="exponent"
                            type="number"
                            min={-5}
                            max={10}
                            value={exponent}
                            onChange={(e) => {
                              const value = Number(e.target.value)
                              if (!Number.isNaN(value)) {
                                setExponent(value)
                                setShowSteps(false)
                              }
                            }}
                            className="border rounded-md px-3 py-2 text-sm w-24 outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary"
                          />
                        </div>

                        <div className="bg-muted rounded-2xl px-4 py-3">
                          <BlockMath
                            math={`f(x) = x^{${exponent}} \\Rightarrow ${derivativeMath}`}
                          />
                        </div>

                        <div className="flex flex-col gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            className="self-start rounded-xl text-xs font-semibold"
                            onClick={() => setShowSteps((prev) => !prev)}
                          >
                            {showSteps
                              ? "Hide step-by-step explanation"
                              : "Show step-by-step explanation"}
                          </Button>

                          {showSteps && (
                            <div className="bg-white rounded-2xl border px-4 py-3 space-y-2 text-xs text-muted-foreground">
                              <p className="font-semibold text-foreground">
                                Step-by-step: how the Power Rule works
                              </p>
                              <ol className="list-decimal list-inside space-y-1">
                                <li>
                                  Start with your function:{" "}
                                  <InlineMath math={`f(x) = x^{${exponent}}`} />.
                                </li>
                                <li>
                                  Bring the exponent down in front. That becomes your
                                  new coefficient:{" "}
                                  <InlineMath
                                    math={`${exponent}x^{${exponent}}`}
                                  />{" "}
                                  (for now, keep the same exponent on{" "}
                                  <InlineMath math="x" />).
                                </li>
                                <li>
                                  Subtract 1 from the exponent to get the new power:{" "}
                                  <InlineMath
                                    math={`f'(x) = ${exponent}x^{${exponent - 1}}`}
                                  />
                                  . If <InlineMath math="n = 0" />, the derivative is{" "}
                                  <InlineMath math="0" /> because constant functions
                                  don&apos;t change.
                                </li>
                              </ol>
                              <p>
                                This same pattern works for any real number{" "}
                                <InlineMath math="n" />: multiply by the exponent, then
                                lower the exponent by 1.
                              </p>
                            </div>
                          )}
                        </div>

                        <p className="text-xs text-slate-600">
                          Notice how changing <InlineMath math="n" /> here matches
                          what you saw in the graphs: higher powers grow faster, and
                          their derivatives are steeper.
                        </p>
                      </CardContent>
                    </Card>

                    <p className="text-xs text-slate-700 text-center max-w-md mx-auto">
                      Takeaway: whenever you see a power of{" "}
                      <InlineMath math="x" />, you can use the Power Rule to find its
                      derivative quickly — multiply by the exponent, then subtract 1
                      from that exponent.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* REMEMBER + COMMON MISTAKES UNDER DETAILED NOTES */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Remember This! */}
              <div className="bg-[#FF4B4B] rounded-3xl p-6 shadow-lg text-white">
                <h2 className="text-2xl font-bold mb-4">Remember This!</h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <p className="text-base leading-relaxed">
                      Bring down the exponent as a coefficient.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <p className="text-base leading-relaxed">
                      Subtract 1 from the exponent to get the new power.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <p className="text-base leading-relaxed">
                      Apply the rule to each term separately in a sum.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xl">✓</span>
                    <p className="text-base leading-relaxed">
                      Constants like <InlineMath math="7" /> have derivative{" "}
                      <InlineMath math="0" />.
                    </p>
                  </div>
                </div>
              </div>

              {/* Common Mistakes */}
              <Card className="border-2 shadow-lg rounded-3xl">
                <CardHeader>
                  <CardTitle className="text-base">
                    Common Mistakes to Avoid
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <p className="text-muted-foreground">
                    Even when students know the rule, small slips are common.
                    Watch out for these:
                  </p>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>
                      <span className="font-medium">Forgetting to subtract 1</span>{" "}
                      from the exponent, e.g. writing{" "}
                      <InlineMath math="x^5 \to 5x^5" /> instead of{" "}
                      <InlineMath math="5x^4" />.
                    </li>
                    <li>
                      <span className="font-medium">Dropping the variable</span> and
                      writing just <InlineMath math="5" /> instead of{" "}
                      <InlineMath math="5x^4" />.
                    </li>
                    <li>
                      <span className="font-medium">
                        Applying the rule to constants
                      </span>{" "}
                      like <InlineMath math="7" />. A constant’s derivative is{" "}
                      <InlineMath math="0" />, not{" "}
                      <InlineMath math="7x^{-1}" />.
                    </li>
                    <li>
                      <span className="font-medium">Not working term-by-term</span>{" "}
                      in expressions like{" "}
                      <InlineMath math="x^3 + x^2" /> — differentiate each part,
                      then add the results.
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Topics and Progress Side by Side (under everything) */}
            <div className="grid grid-cols-2 gap-4">
              {/* Topics */}
              <div className="bg-white border-2 shadow-lg rounded-3xl p-4">
                <h3 className="text-sm font-bold text-foreground mb-2">
                  Topics
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  <Badge className="bg-primary text-white px-2 py-0.5 text-xs">
                    Derivatives
                  </Badge>
                  <Badge className="bg-[#58CC02] text-white px-2 py-0.5 text-xs">
                    AP Calc
                  </Badge>
                  <Badge className="bg-[#1CB0F6] text-white px-2 py-0.5 text-xs">
                    Fundamental
                  </Badge>
                </div>
              </div>

              {/* Progress */}
              <div className="bg-white border-2 shadow-lg rounded-3xl p-4">
                <h3 className="text-sm font-bold text-foreground mb-2">
                  Your Progress
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">
                      Lesson {currentLesson} of {totalLessons}
                    </span>
                    <span className="text-primary font-bold">
                      {progressPercentage}%
                    </span>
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
          {/* END RIGHT COLUMN */}
        </div>
      </div>
    </div>
  )
}
