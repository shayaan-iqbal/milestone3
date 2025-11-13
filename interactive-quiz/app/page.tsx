"use client"

import { useState, useEffect, JSX } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { InlineMath } from "react-katex"
import "katex/dist/katex.min.css"
import { CalculusGraph } from "@/components/CalculusGraph"

// --- Question Data Setup ---

interface QuestionBase {
  id: number
  title: string
  type: "slider" | "mcq"
}

interface SliderQuestion extends QuestionBase {
  type: "slider"
  correctAnswer: number
  tolerance: number
}

interface McqQuestion extends QuestionBase {
  type: "mcq"
  options: string[]
  correctIndex: number // Index of the correct option (0-indexed)
  correctAnswer: string // The string value of the correct answer
}

type Question = SliderQuestion | McqQuestion

const questions: Question[] = [
  {
    id: 1,
    title: "Find the Derivative",
    type: "slider",
    correctAnswer: 4.0,
    tolerance: 0.3,
  } as SliderQuestion,
  {
    id: 2,
    title: "Find the Global Maximum",
    type: "slider",
    correctAnswer: 4.0,
    tolerance: 0.3,
  } as SliderQuestion,
  {
    id: 3,
    title: "Find the Global Minimum",
    type: "slider",
    correctAnswer: 1.0,
    tolerance: 0.3,
  } as SliderQuestion,
  {
    id: 4,
    title: "Match the Tangent Line",
    type: "mcq",
    options: ["Slope = -1", "Slope = 0", "Slope = 1", "Slope = 2"],
    correctIndex: 2, // Derivative of sin(x) at x=0 is cos(0) = 1
    correctAnswer: "Slope = 1",
  } as McqQuestion,
  {
    id: 5,
    title: "Evaluate the Definite Integral",
    type: "mcq",
    options: [
      "6",
      "8", // Correct: Area under f(x)=x+1 from -1 to 3 is a triangle with base 4, height 4. Area = 1/2 * 4 * 4 = 8.
      "4",
      "10",
    ],
    correctIndex: 1,
    correctAnswer: "8",
  } as McqQuestion,
]

// Question-specific hints and mistakes (Updated to use JSX for hints)
const questionContent: Record<number, {
  hints: JSX.Element
  mistakes: string[]
}> = {
  1: {
    hints: (
        <>
            <p className="text-sm leading-relaxed mb-2">
                Remember the Power Rule: If <InlineMath math="f(x) = x^n" />, then <InlineMath math="f'(x) = nx^{n-1}" />.
            </p>
            <p className="text-sm leading-relaxed mb-1">
                • For <InlineMath math="f(x) = x^2" />, the derivative is <InlineMath math="f'(x) = 2x" />.
            </p>
            <p className="text-sm leading-relaxed mt-2">
                At <InlineMath math="x = 2" />, the slope should be <InlineMath math="f'(2) = 2(2) = 4" />.
            </p>
        </>
    ),
    mistakes: [
      "Forgetting to multiply by the exponent: Don't forget to bring down the exponent!",
      "Using the function value instead of the derivative: They're different concepts!",
      "Confusing the slope with the point: The slope tells you how steep the tangent line is, not where it touches the curve."
    ]
  },
  2: {
    hints: (
        <>
            <p className="text-sm leading-relaxed mb-2">
                To find the global maximum of <InlineMath math="f(x) = -x^2 + 4x" />, set <InlineMath math="f'(x)=0" />:
            </p>
            <p className="text-sm leading-relaxed mb-1">
                • Derivative: <InlineMath math="f'(x) = -2x + 4" />. Solving for <InlineMath math="x" /> gives <InlineMath math="x = 2" />.
            </p>
            <p className="text-sm leading-relaxed mb-1">
                • Find <InlineMath math="f(2)" />: <InlineMath math="f(2) = -(2)^2 + 4(2) = 4" />.
            </p>
            <p className="text-sm leading-relaxed mt-2">
                The global maximum value is <InlineMath math="4" />.
            </p>
        </>
    ),
    mistakes: [
      "Confusing x-value with y-value: The maximum occurs at x = 2, but we're asking for the y-value.",
      "Forgetting to check if it's a maximum: The second derivative test confirms it's a maximum, not a minimum.",
      "Not evaluating the function: You must plug the x-value back into the function to get the y-value!"
    ]
  },
  3: {
    hints: (
        <>
            <p className="text-sm leading-relaxed mb-2">
                To find the global minimum of <InlineMath math="f(x) = (x-3)^2 + 1" />, set <InlineMath math="f'(x)=0" />:
            </p>
            <p className="text-sm leading-relaxed mb-1">
                • Derivative: <InlineMath math="f'(x) = 2(x-3)" />. Solving for <InlineMath math="x" /> gives <InlineMath math="x = 3" />.
            </p>
            <p className="text-sm leading-relaxed mb-1">
                • Find <InlineMath math="f(3)" />: <InlineMath math="f(3) = (3-3)^2 + 1 = 1" />.
            </p>
            <p className="text-sm leading-relaxed mt-2">
                The global minimum value is <InlineMath math="1" />.
            </p>
        </>
    ),
    mistakes: [
      "Confusing x-value with y-value: The minimum occurs at x = 3, but we're asking for the y-value.",
      "Mistaking the minimum for the maximum.",
      "Calculating the derivative, but forgetting to evaluate the original function at the critical point."
    ]
  },
  4: {
    hints: (
        <>
            <p className="text-sm leading-relaxed mb-2">
                The derivative of <InlineMath math="f(x) = \sin(x)" /> is <InlineMath math="f'(x) = \cos(x)" />.
            </p>
            <p className="text-sm leading-relaxed mt-2">
                The slope at <InlineMath math="x=0" /> is <InlineMath math="f'(0) = \cos(0) = 1" />.
            </p>
        </>
    ),
    mistakes: [
      "Using the function value $f(0)=0$ instead of the derivative $f'(0)$.",
      "Confusing the derivative of $\\sin(x)$ with $-\\cos(x)$ or another function.",
    ]
  },
  5: {
    hints: (
        <>
            <p className="text-sm leading-relaxed mb-2">
                The integral represents the area under the curve <InlineMath math="f(x) = x+1" /> from <InlineMath math="x=-1" /> to <InlineMath math="x=3" />.
            </p>
            <p className="text-sm leading-relaxed mb-1">
                This area forms a single right triangle above the x-axis.
            </p>
            <p className="text-sm leading-relaxed mt-2">
                Base length is <InlineMath math="3 - (-1) = 4" />. Height is <InlineMath math="f(3) = 4" />. Area: <InlineMath math="\frac{1}{2} \cdot 4 \cdot 4 = 8" />.
            </p>
        </>
    ),
    mistakes: [
      "Using the wrong integration bounds or forgetting the bounds.",
      "Calculating the function area incorrectly (e.g., trapezoid instead of triangle).",
      "Confusing the antiderivative with the definite integral value.",
    ]
  }
}

const MAX_QUESTION = 5

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(1)
  const [sliderValue, setSliderValue] = useState(50)
  const [timeRemaining, setTimeRemaining] = useState(60)
  const [showHint, setShowHint] = useState(false)
  const [showMistakes, setShowMistakes] = useState(false)
  const [isAnswerChecked, setIsAnswerChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [selectedMcqOption, setSelectedMcqOption] = useState<number | null>(null)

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

  // Timer useEffect (Optional but kept for completeness)
  useEffect(() => {
    // Timer logic can go here
  }, [timeRemaining])

  // Reset state when changing questions
  const resetQuestionState = () => {
    setSliderValue(50)
    setIsAnswerChecked(false)
    setIsCorrect(null)
    setShowHint(false)
    setShowMistakes(false)
    setSelectedMcqOption(null)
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
      resetQuestionState()
    } else {
        // Move to completion screen
        setCurrentQuestion(currentQuestion + 1)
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
      resetQuestionState()
    }
  }
  
  const handleRetryQuiz = () => {
    setCurrentQuestion(1)
    resetQuestionState()
    setTimeRemaining(60) // Reset timer if you use it
  }

  // Answer checking logic for both types
  const handleCheckAnswer = () => {
    let correct = false;
    let userAnswer = "N/A";

    if (questionData.type === "slider") {
      const sliderAnswer = parseFloat(displayValue);
      const data = questionData as SliderQuestion;
      const difference = Math.abs(sliderAnswer - data.correctAnswer);
      correct = difference <= data.tolerance;
      userAnswer = displayValue;
    } else if (questionData.type === "mcq") {
      const data = questionData as McqQuestion;
      correct = selectedMcqOption === data.correctIndex;
      userAnswer = selectedMcqOption !== null ? data.options[selectedMcqOption] : "No Answer";
    }

    setIsCorrect(correct)
    setIsAnswerChecked(true)
  }

  // Convert slider value based on question type
  const displayValue = currentQuestion === 1
    ? ((sliderValue / 100) * 10 - 5).toFixed(1)
    : ((sliderValue / 100) * 5).toFixed(1)

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Determine question type for graph component
  const getGraphQuestionType = () => {
    if (currentQuestion === 1) return "derivative"
    if (currentQuestion === 2) return "maximum"
    if (currentQuestion === 3) return "minimum"
    if (currentQuestion === 4) return "mcq_tangent" 
    if (currentQuestion === 5) return "integral" 
    return "mcq_tangent" 
  }

  // --- JSX Helpers ---

  const instructionText = () => {
    switch (currentQuestion) {
      case 1:
        return (
          <>
            The function <InlineMath math="f(x) = x^2" /> is shown in the graph below.
            Adjust the tangent line's slope using the slider to match the derivative <InlineMath math="f'(2)" />.
          </>
        )
      case 2:
        return (
          <>
            The function <InlineMath math="f(x) = -x^2 + 4x" /> is shown in the graph below.
            Adjust the slider to find the <InlineMath math="y" />-value of the global maximum.
          </>
        )
      case 3:
        return (
          <>
            The function <InlineMath math="f(x) = (x-3)^2 + 1" /> is shown in the graph below.
            Adjust the slider to find the <InlineMath math="y" />-value of the global minimum.
          </>
        )
      case 4:
        return (
          <>
            The graph of <InlineMath math="f(x) = \sin(x)" /> is shown below. Select the correct slope for the tangent line at <InlineMath math="x=0" />.
          </>
        )
      case 5:
        return (
          <>
            The graph of <InlineMath math="f(x) = x+1" /> is shown below. Evaluate the definite integral <InlineMath math="\int_{-1}^{3} (x+1) \, dx" />.
          </>
        )
      default:
        return ""
    }
  }

  const graphTitle = () => {
    switch (currentQuestion) {
      case 1:
        return (
          <>
            <InlineMath math="f(x) = x^2" /> with Tangent Line at <InlineMath math="x=2" />
          </>
        )
      case 2:
        return (
          <>
            <InlineMath math="f(x) = -x^2 + 4x" /> (Maximum Search)
          </>
        )
      case 3:
        return (
          <>
            <InlineMath math="f(x) = (x-3)^2 + 1" /> (Minimum Search)
          </>
        )
      case 4:
        return (
          <>
            <InlineMath math="f(x) = \sin(x)" /> at <InlineMath math="x=0" />
          </>
        )
      case 5:
        return (
            <>
                Area under <InlineMath math="f(x) = x+1" /> from <InlineMath math="x=-1" /> to <InlineMath math="x=3" />
            </>
        )
      default:
        return <InlineMath math="Graph" />
    }
  }
  
  const McqOptions = (data: McqQuestion) => (
    <div className="grid grid-cols-1 gap-3">
      {data.options.map((option, index) => (
        <button
          key={index}
          onClick={() => !isAnswerChecked && setSelectedMcqOption(index)}
          className={`
            w-full py-4 px-5 rounded-xl border-2 font-bold transition-all duration-200 text-base
            ${selectedMcqOption === index
              ? isAnswerChecked
                ? (index === data.correctIndex ? 'bg-[#58CC02] border-[#4AA802] text-white shadow-lg' : 'bg-[#FF4B4B] border-[#D94242] text-white shadow-lg')
                : 'bg-yellow-300 border-yellow-400 text-gray-900 shadow-md'
              : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-100'
            }
            ${isAnswerChecked && index === data.correctIndex && selectedMcqOption !== index ? 'border-4 border-[#58CC02] text-gray-900' : ''}
          `}
          disabled={isAnswerChecked}
        >
          {/* Render Q4 options as text, Q5 options as math (since they are numbers) */}
          {data.id === 5 ? <InlineMath math={option} /> : option} 
        </button>
      ))}
    </div>
  )


  // --- Main Render ---

  if (currentQuestion > MAX_QUESTION) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="max-w-md mx-auto p-8 text-center bg-white shadow-2xl rounded-3xl border-4 border-[#58CC02]">
          <h1 className="text-4xl font-extrabold text-[#58CC02] mb-4">Quiz Completed! 🎉</h1>
          <p className="text-lg text-gray-700 mb-8">You successfully finished all the questions.</p>
          <div className="space-y-4">
            <Button
              className="w-full h-12 bg-[#FFC800] hover:bg-[#FFC800]/90 text-white text-base rounded-2xl font-bold shadow-lg"
              onClick={handleRetryQuiz}
            >
              Retry Quiz
            </Button>
            <Button
              className="w-full h-12 bg-gray-300 text-gray-600 text-base rounded-2xl font-bold disabled:opacity-100"
              disabled
            >
              Next Lesson (Coming Soon)
            </Button>
          </div>
        </div>
      </div>
    )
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
            {/* Mascot Image removed for brevity and focus */}
          </div>
        </div>

        {/* Question Number Badge */}
        <div className="flex items-center gap-3 mb-5">
          <div className="bg-primary text-white px-5 py-2 rounded-full font-bold text-base shadow-lg">
            Question {currentQuestion} of {MAX_QUESTION}
          </div>
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${(currentQuestion / MAX_QUESTION) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Instruction Card */}
        <div className="bg-[#59b514] border-2 border-[#58CC02] shadow-lg rounded-3xl p-5 mb-4 text-white">
          <h2 className="text-xl font-bold mb-2">
            {questionData.title}
          </h2>
          <p className="text-sm leading-relaxed">
            {instructionText()}
          </p>
        </div>

        {/* Interactive/Graph Card (Always show for Q1-Q5) */}
        <div className="bg-[#1CB0F6] rounded-3xl p-6 shadow-lg text-white mb-4">
          <h3 className="text-xl font-bold mb-4">
            {graphTitle()}
          </h3>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 min-h-[400px] border-2 border-white/20">
            <CalculusGraph
              slope={parseFloat(displayValue)}
              correctSlope={questionData.type === "slider" ? (questionData as SliderQuestion).correctAnswer : 0}
              showCorrect={isAnswerChecked}
              questionType={getGraphQuestionType()}
              yValue={parseFloat(displayValue)}
            />
          </div>
        </div>

        {/* Slider Section Card (Only for Slider Questions) */}
        {questionData.type === "slider" && (
          <div className="bg-white border-2 shadow-lg rounded-3xl p-5 mb-4">
            <h3 className="text-base font-bold text-foreground mb-4">
              {currentQuestion === 1 ? <>Set the Slope <InlineMath math="f'(2)" /></> : <>Select the {questionData.id === 2 ? "Maximum" : "Minimum"} <InlineMath math="y" />-value</>}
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
                disabled={isAnswerChecked}
              />
            </div>
          </div>
        )}

        {/* MCQ Options Section Card (Only for MCQ Questions) */}
        {questionData.type === "mcq" && (
          <div className="bg-white border-2 shadow-lg rounded-3xl p-5 mb-4">
            <h3 className="text-base font-bold text-foreground mb-4">
              Choose the correct option:
            </h3>
            {McqOptions(questionData as McqQuestion)}
          </div>
        )}
        
        {/* Helper Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            <button
              onClick={() => setShowHint(!showHint)}
              className="bg-[#FFC800] hover:bg-[#FFC800]/90 text-blue font-semibold py-2.5 px-5 rounded-2xl shadow-lg border-2 border-[#FFC800] transition-transform hover:scale-105 text-sm"
            >
              {showHint ? "Hide Hint" : "Need a Hint?"}
            </button>
            <button
              onClick={() => setShowMistakes(!showMistakes)}
              className="bg-[#CE82FF] hover:bg-[#CE82FF]/90 text-blue font-semibold py-2.5 px-5 rounded-2xl shadow-lg border-2 border-[#CE82FF] transition-transform hover:scale-105 text-sm"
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
              {isCorrect ? 'Correct! 🥳' : 'Not Quite 🤔'}
            </h3>
            <p className="text-sm leading-relaxed">
              {isCorrect
                ? `Great job! The correct answer is ${questionData.correctAnswer}.`
                : `The correct answer is ${questionData.type === 'slider' ? questionData.correctAnswer : (questionData as McqQuestion).correctAnswer}. ${questionData.type === 'slider' ? 'Try to match the green dashed line!' : 'Try again!'}`
              }
            </p>
          </div>
        )}

        {/* Hint Panel (Now using the JSX fragments from questionContent) */}
        {showHint && (
          <div className="bg-[#FFC800] border-2 border-[#FFC800] shadow-lg rounded-3xl p-5 mb-4 text-white">
            <h3 className="text-lg font-bold mb-2">Hint</h3>
            {questionContent[currentQuestion].hints}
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
            className="flex-1 h-12 bg-[#FFFFFF] border-4 border-green hover:bg-[#58CC02]/90 text-black text-base rounded-2xl font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={isAnswerChecked ? handleNextQuestion : handleCheckAnswer}
            disabled={
                // Disable if not checked AND (mcq not selected)
                !isAnswerChecked && (
                    (questionData.type === 'mcq' && selectedMcqOption === null)
                )
            }
          >
            {isAnswerChecked ? (currentQuestion >= MAX_QUESTION ? "Finish Quiz" : "Next Question →") : "Check Answer"}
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