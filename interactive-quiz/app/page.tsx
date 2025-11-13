"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { InlineMath } from "react-katex"
import "katex/dist/katex.min.css"
import { CalculusGraph } from "@/components/CalculusGraph"

// Question data with proper LaTeX rendering
const questions = [
  {
    id: 1,
    title: "Find the Derivative",
    correctAnswer: 4.0,
    tolerance: 0.3,
  },
  {
    id: 2,
    title: "Find the Global Maximum",
    correctAnswer: 4.0,
    tolerance: 0.3,
  }
]

// Question-specific hints and mistakes
const questionContent: Record<number, {
  mistakes: string[]
}> = {
  1: {
    mistakes: [
      "Forgetting to multiply by the exponent: Don't forget to bring down the exponent!",
      "Using the function value instead of the derivative: They're different concepts!",
      "Confusing the slope with the point: The slope tells you how steep the tangent line is, not where it touches the curve."
    ]
  },
  2: {
    mistakes: [
      "Confusing x-value with y-value: The maximum occurs at x = 2, but we're asking for the y-value.",
      "Forgetting to check if it's a maximum: The second derivative test confirms it's a maximum, not a minimum.",
      "Not evaluating the function: You must plug the x-value back into the function to get the y-value!"
    ]
  }
}

const MAX_QUESTION = 2 // Only allow navigation to first 2 questions

export default function QuizPage() {
  // State for quiz functionality
  const [currentQuestion, setCurrentQuestion] = useState(1)
  const [sliderValue, setSliderValue] = useState(50)
  const [timeRemaining, setTimeRemaining] = useState(60)
  const [showHint, setShowHint] = useState(false)
  const [showMistakes, setShowMistakes] = useState(false)
  const [isAnswerChecked, setIsAnswerChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

   // Timer countdown effect
  useEffect(() => {
    // Stop if time is already 0
    if (timeRemaining <= 0) return

    // Decrease every 1 second
    const timer = setInterval(() => {
      setTimeRemaining((prev) => prev - 1)
    }, 1000)

    // Cleanup when component unmounts or timer resets
    return () => clearInterval(timer)
  }, [timeRemaining])

  useEffect(() => {
  if (timeRemaining === 0) {
    alert("⏰ Time’s up! Try again or move to the next question.")
    setIsAnswerChecked(true)
  }
}, [timeRemaining])

  // Get current question data
  const questionData = questions[currentQuestion - 1]

  // Convert slider value based on question type
  // Question 1: -5 to +5 (slope)
  // Question 2: 0 to 5 (y-value)
  const displayValue = currentQuestion === 1
    ? ((sliderValue / 100) * 10 - 5).toFixed(1)
    : ((sliderValue / 100) * 5).toFixed(1)

  // Answer checking logic
  const handleCheckAnswer = () => {
    const userAnswer = parseFloat(displayValue)
    const difference = Math.abs(userAnswer - questionData.correctAnswer)
    const correct = difference <= questionData.tolerance

    setIsCorrect(correct)
    setIsAnswerChecked(true)
  }

  // Question navigation
  const handleNextQuestion = () => {
    if (currentQuestion < MAX_QUESTION) {
      setCurrentQuestion(currentQuestion + 1)
      setSliderValue(50)
      setIsAnswerChecked(false)
      setIsCorrect(null)
      setShowHint(false)
      setShowMistakes(false)
      setTimeRemaining(60)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1)
      setSliderValue(50)
      setIsAnswerChecked(false)
      setIsCorrect(null)
      setShowHint(false)
      setShowMistakes(false)
      setTimeRemaining(60)
    }
  }

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        {/* Header with Timer */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 md:gap-4">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Quiz Time!</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-[#FFC800] text-white px-5 py-2 rounded-2xl shadow-lg">
              <span className="font-mono text-lg font-bold">{formatTime(timeRemaining)}</span>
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
            Question {currentQuestion} of 5
          </div>
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${(currentQuestion / 5) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Instruction Card */}
        <div className="bg-[#58CC02] border-2 border-[#58CC02] shadow-lg rounded-3xl p-5 mb-4 text-white">
          <h2 className="text-xl font-bold mb-2">
            {questionData.title}
          </h2>
          <p className="text-sm leading-relaxed">
            {currentQuestion === 1 ? (
              <>
                The function <InlineMath math="f(x)" /> is shown in the graph below.
                Adjust the tangent line's slope using the slider to match the derivative <InlineMath math="f'(2)" />.
              </>
            ) : (
              <>
                The function <InlineMath math="f(x) = -x^2 + 4x" /> is shown in the graph below.
                Adjust the slider to find the <InlineMath math="y" />-value of the global maximum.
              </>
            )}
          </p>
        </div>

        {/* Interactive Graph Card */}
        <div className="bg-[#1CB0F6] rounded-3xl p-6 shadow-lg text-white mb-4">
          <h3 className="text-xl font-bold mb-4">
            {currentQuestion === 1 ? (
              <>
                <InlineMath math="f(x)" /> with Tangent Line at <InlineMath math="x=2" />
              </>
            ) : (
              <>
                <InlineMath math="f(x) = -x^2 + 4x" />
              </>
            )}
          </h3>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 min-h-[400px] border-2 border-white/20">
            <CalculusGraph
              slope={parseFloat(displayValue)}
              correctSlope={questionData.correctAnswer}
              showCorrect={isAnswerChecked}
              questionType={currentQuestion === 1 ? "derivative" : "maximum"}
              yValue={currentQuestion === 2 ? parseFloat(displayValue) : undefined}
            />
          </div>
        </div>

        {/* Slider Section Card */}
        <div className="bg-white border-2 shadow-lg rounded-3xl p-5 mb-4">
          <h3 className="text-base font-bold text-foreground mb-4">
            {currentQuestion === 1 ? (
              <>Set the Slope <InlineMath math="f'(2)" /></>
            ) : (
              <>Select the Maximum <InlineMath math="y" />-value</>
            )}
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                {currentQuestion === 1 ? "-5" : "0"}
              </span>
              <div className="bg-primary text-white px-6 py-3 rounded-2xl shadow-lg">
                <span className="text-3xl font-bold">{displayValue}</span>
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                {currentQuestion === 1 ? "+5" : "5"}
              </span>
            </div>
            <Slider
              value={[sliderValue]}
              onValueChange={(value) => setSliderValue(value[0])}
              max={100}
              step={1}
              className="w-full"
            />
          </div>
        </div>

        {/* Helper Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <button
            onClick={() => setShowHint(!showHint)}
            className="bg-[#FFC800] hover:bg-[#FFC800]/90 text-white font-semibold py-2.5 px-5 rounded-2xl shadow-lg border-2 border-[#FFC800] transition-transform hover:scale-105 text-sm"
          >
            {showHint ? "Hide Hint" : "Need a Hint?"}
          </button>
          <button
            onClick={() => setShowMistakes(!showMistakes)}
            className="bg-[#CE82FF] hover:bg-[#CE82FF]/90 text-white font-semibold py-2.5 px-5 rounded-2xl shadow-lg border-2 border-[#CE82FF] transition-transform hover:scale-105 text-sm"
          >
            {showMistakes ? "Hide Mistakes" : "Common Mistakes"}
          </button>
        </div>

        {/* Feedback Message */}
        {isAnswerChecked && isCorrect !== null && (
          <div className={`border-2 shadow-lg rounded-3xl p-5 mb-4 text-white ${
            isCorrect
              ? 'bg-[#58CC02] border-[#58CC02]'
              : 'bg-[#FF4B4B] border-[#FF4B4B]'
          }`}>
            <h3 className="text-xl font-bold mb-2">
              {isCorrect ? 'Correct!' : 'Not Quite'}
            </h3>
            <p className="text-sm leading-relaxed">
              {isCorrect
                ? `Great job! The correct answer is ${questionData.correctAnswer}.`
                : `Your answer (${displayValue}) is not quite right. The correct answer is ${questionData.correctAnswer}. ${currentQuestion === 1 ? 'Try to match the green dashed line!' : 'Try again!'}`
              }
            </p>
          </div>
        )}

        {/* Hint Panel */}
        {showHint && (
          <div className="bg-[#FFC800] border-2 border-[#FFC800] shadow-lg rounded-3xl p-5 mb-4 text-white">
            <h3 className="text-lg font-bold mb-2">Hint</h3>
            {currentQuestion === 1 ? (
              <>
                <p className="text-sm leading-relaxed mb-2">
                  Remember the Power Rule: If <InlineMath math="f(x) = x^n" />, then <InlineMath math="f'(x) = nx^{n-1}" />.
                </p>
                <p className="text-sm leading-relaxed mb-2">
                  For <InlineMath math="f(x) = x^2" />:
                </p>
                <p className="text-sm leading-relaxed mb-1">
                  • The exponent is <InlineMath math="n = 2" />
                </p>
                <p className="text-sm leading-relaxed mb-1">
                  • Apply the power rule: <InlineMath math="f'(x) = 2x^1 = 2x" />
                </p>
                <p className="text-sm leading-relaxed mb-1">
                  • At <InlineMath math="x = 2" />: <InlineMath math="f'(2) = 2(2) = 4" />
                </p>
                <p className="text-sm leading-relaxed mt-2">
                  So the slope of the tangent line at <InlineMath math="x = 2" /> should be <InlineMath math="4" />.
                </p>
              </>
            ) : (
              <>
                <p className="text-sm leading-relaxed mb-2">
                  To find the global maximum of <InlineMath math="f(x) = -x^2 + 4x" />:
                </p>
                <p className="text-sm leading-relaxed mb-1">
                  • Take the derivative: <InlineMath math="f'(x) = -2x + 4" />
                </p>
                <p className="text-sm leading-relaxed mb-1">
                  • Set it equal to zero: <InlineMath math="-2x + 4 = 0" />
                </p>
                <p className="text-sm leading-relaxed mb-1">
                  • Solve for <InlineMath math="x" />: <InlineMath math="x = 2" />
                </p>
                <p className="text-sm leading-relaxed mb-1">
                  • Find <InlineMath math="f(2)" />: <InlineMath math="f(2) = -(2)^2 + 4(2) = -4 + 8 = 4" />
                </p>
                <p className="text-sm leading-relaxed mt-2">
                  The global maximum value is <InlineMath math="4" />, occurring at <InlineMath math="x = 2" />.
                </p>
              </>
            )}
          </div>
        )}

        {/* Common Mistakes Panel */}
        {showMistakes && (
          <div className="bg-[#CE82FF] border-2 border-[#CE82FF] shadow-lg rounded-3xl p-5 mb-4 text-white">
            <h3 className="text-lg font-bold mb-2">Common Mistakes</h3>
            <ul className="text-sm space-y-3">
              {questionContent[currentQuestion].mistakes.map((mistake, index) => (
                <li key={index} className="flex gap-2">
                  <span className="font-bold">•</span>
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1 h-12 text-base rounded-2xl border-2 font-semibold"
            onClick={handlePreviousQuestion}
            disabled={currentQuestion === 1}
          >
            ← Previous
          </Button>
          <Button
            className="flex-1 h-12 bg-[#58CC02] hover:bg-[#58CC02]/90 text-white text-base rounded-2xl font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={isAnswerChecked ? handleNextQuestion : handleCheckAnswer}
            disabled={isAnswerChecked && currentQuestion >= MAX_QUESTION}
          >
            {isAnswerChecked ? (currentQuestion >= MAX_QUESTION ? "More Coming Soon" : "Next Question →") : "Check Answer"}
          </Button>
        </div>

        {/* Progress Indicator */}
        <div className="mt-5 grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((q) => (
            <div
              key={q}
              className={`h-2 rounded-full transition-all duration-300 ${
                q <= currentQuestion ? 'bg-[#58CC02]' : 'bg-muted'
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  )
}
