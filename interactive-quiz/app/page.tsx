"use client"

import { useState, useEffect, JSX, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { InlineMath } from "react-katex"
import "katex/dist/katex.min.css"
import { CalculusGraph } from "@/components/CalculusGraph"

// Define the initial time in seconds (3 minutes)
const INITIAL_TIME_SECONDS = 180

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

// --- Quiz Summary Types ---
interface SummaryItem {
  question: Question;
  isCorrect: boolean;
  userAnswer: string;
}

interface QuizSummaryProps {
  summary: SummaryItem[];
  // Using the same type as the global questionContent for consistency
  questionContent: Record<number, { hints: JSX.Element; mistakes: string[] }>;
  onRetry: () => void;
}
// --- END Quiz Summary Types ---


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

// Question-specific hints and mistakes 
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

// --- Quiz Summary Component (Updated for Seamless Explanation Toggle) ---
const QuizSummary = ({ summary, questionContent, onRetry }: QuizSummaryProps) => {
  // Local state to track which explanations are open. Using an object for quick lookups.
  const [openExplanations, setOpenExplanations] = useState<Record<number, boolean>>({});

  const correctCount = useMemo(() => summary.filter(item => item.isCorrect).length, [summary]);
  const totalQuestions = summary.length;
  // Removed ** bolding from the percentage score display
  const scorePercentage = ((correctCount / totalQuestions) * 100).toFixed(0);

  // Toggle function
  const toggleExplanation = (questionId: number) => {
    setOpenExplanations(prev => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Score Header Card */}
        <div className="bg-[#1CB0F6] shadow-2xl rounded-3xl p-8 text-center text-white mb-8 border-4 border-[#1CB0F6]">
          <h1 className="text-4xl font-extrabold mb-3">Quiz Results</h1>
          <p className="text-2xl font-semibold">You scored {correctCount} out of {totalQuestions}</p>
          <div className="mt-4 bg-white text-[#1CB0F6] px-5 py-2 rounded-xl inline-block shadow-lg">
             <span className="text-3xl font-extrabold">{scorePercentage}%</span>
          </div>
        </div>

        {/* Detailed Breakdown Card */}
        <div className="bg-white shadow-2xl rounded-3xl p-6 border-4 border-gray-200 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b-2 pb-2">Detailed Breakdown</h2>
          <div className="space-y-6">
            {summary.map((item, index) => {
                const questionId = item.question.id;
                const isOpen = openExplanations[questionId];
                const cardBgColor = item.isCorrect ? 'bg-[#58CC02]' : 'bg-[#FF4B4B]';
                const cardBorderColor = item.isCorrect ? 'border-[#4AA802]' : 'border-[#D94242]';

                return (
                    <div
                        key={questionId}
                        className={`p-5 rounded-3xl border-2 transition-all shadow-lg ${cardBgColor} ${cardBorderColor}`} 
                    >
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="text-lg font-bold text-white">
                                Q{index + 1}: {item.question.title}
                            </h3>
                            {}
                            <span className={`px-4 py-1 rounded-full text-sm font-bold shadow-sm bg-white ${
                                item.isCorrect
                                  ? 'text-[#58CC02]' 
                                  : 'text-[#FF4B4B]'
                            }`}>
                                {item.isCorrect ? 'Correct' : 'Incorrect'}
                            </span>
                        </div>

                        <div className="text-sm space-y-2 pl-2 mb-4 text-white"> 
                            <p>
                                <span className="font-bold">Your Answer:</span>{' '}
                                <span className="font-semibold">
                                    {item.userAnswer || (item.question.type === 'slider' ? 'Not Answered' : 'Not Selected')}
                                </span>
                            </p>
                            <p>
                                <span className="font-bold">Correct Answer:</span>{' '}
                                <span className="font-semibold">
                                    {item.question.type === 'mcq'
                                      ? (item.question as McqQuestion).correctAnswer
                                      : (item.question as SliderQuestion).correctAnswer
                                    }
                                </span>
                            </p>
                        </div>

                        {/* Explanation Toggle/Container */}
                        <div 
                          className={`rounded-2xl shadow-inner transition-all duration-300 overflow-hidden ${isOpen ? 'border-2 border-[#FFC800]' : ''}`}
                        >
                            {/* Toggle Button */}
                            <button
                                onClick={() => toggleExplanation(questionId)}
                                className={`w-full bg-[#FFC800] hover:bg-[#FFC800]/90 text-white font-bold py-3 px-5 text-sm flex items-center justify-between transition-colors ${
                                    isOpen ? 'rounded-t-2xl' : 'rounded-2xl'
                                }`}
                            >
                                <span className="text-base">{isOpen ? 'Hide Solution Details' : 'Show Solution Details'}</span>
                                <span>{isOpen ? '▲' : '▼'}</span>
                            </button>
                            
                            {/* Explanation Content */}
                            {isOpen && (
                                <div className="p-4 text-white border-t border-white/50 bg-[#FFC800]">
                                    {questionContent[questionId].hints}
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
            <Button
              className="w-full h-14 bg-[#FFC800] hover:bg-[#FFC800]/90 text-white text-lg rounded-2xl font-bold shadow-lg transition-transform hover:scale-[1.01]"
              onClick={onRetry}
            >
              Retry Quiz
            </Button>
            <Button
              className="w-full h-14 bg-gray-300 text-gray-600 text-lg rounded-2xl font-bold shadow-lg disabled:opacity-100"
              disabled
            >
              Next Lesson (Coming Soon!)
            </Button>
        </div>
      </div>
    </div>
  );
};



export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(1)
  const [sliderValue, setSliderValue] = useState(50)
  const [timeRemaining, setTimeRemaining] = useState(INITIAL_TIME_SECONDS)
  const [isTimerEnabled, setIsTimerEnabled] = useState(true) 
  const [showHint, setShowHint] = useState(false)
  const [showMistakes, setShowMistakes] = useState(false)
  const [isAnswerChecked, setIsAnswerChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [selectedMcqOption, setSelectedMcqOption] = useState<number | null>(null)
  const [showTimeUpModal, setShowTimeUpModal] = useState(false) 
  const [quizSummary, setQuizSummary] = useState<SummaryItem[]>([])
  const [isQuizFinished, setIsQuizFinished] = useState(false)

  const questionData = questions[currentQuestion - 1]

  // Timer countdown effect
  useEffect(() => {
    // Stop if timer is disabled, time is 0, or an answer is checked
    if (!isTimerEnabled || timeRemaining <= 0 || isAnswerChecked) return

    const timer = setInterval(() => {
      setTimeRemaining((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeRemaining, isTimerEnabled, isAnswerChecked])

  // Time's up trigger 
  useEffect(() => {
    if (isTimerEnabled && timeRemaining === 0) {
      setShowTimeUpModal(true)
    }
  }, [timeRemaining, isTimerEnabled])

  // Reset state when changing questions
  const resetQuestionState = () => {
    setSliderValue(50)
    setIsAnswerChecked(false)
    setIsCorrect(null)
    setShowHint(false)
    setShowMistakes(false)
    setSelectedMcqOption(null)
    setTimeRemaining(INITIAL_TIME_SECONDS)
    setShowTimeUpModal(false) 
  }

  // Question navigation
  const handleNextQuestion = () => {
    if (currentQuestion < MAX_QUESTION) {
      setCurrentQuestion(currentQuestion + 1)
      resetQuestionState()
    } else {
        // Switch to Summary View
        setIsQuizFinished(true)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1)
      resetQuestionState()
    }
  }
  // Allow the user to retry the current question
const handleTryAgain = () => {
  setSliderValue(50)         // reset slider position
  setIsAnswerChecked(false)  // hide feedback
  setIsCorrect(null)         // clear correctness
  setShowHint(false)         // hide hint if open
  setShowMistakes(false)     // hide mistakes if open
  setTimeRemaining(60)       // reset timer
}

  
  // Update handleRetryQuiz to reset Summary state
  const handleRetryQuiz = () => {
    setCurrentQuestion(1)
    resetQuestionState()
    setTimeRemaining(INITIAL_TIME_SECONDS) 
    setQuizSummary([]) // Reset summary data
    setIsQuizFinished(false) // Exit summary view
  }

  // Answer checking logic to store results
  const handleCheckAnswer = () => {
    let correct = false;
    let userAnswer = ""; // Variable to store user's answer string

    if (questionData.type === "slider") {
      const sliderAnswer = parseFloat(displayValue);
      const data = questionData as SliderQuestion;
      const difference = Math.abs(sliderAnswer - data.correctAnswer);
      correct = difference <= data.tolerance;
      userAnswer = displayValue; // Save the displayed slider value
    } else if (questionData.type === "mcq") {
      const data = questionData as McqQuestion;
      correct = selectedMcqOption === data.correctIndex;
      userAnswer = selectedMcqOption !== null ? data.options[selectedMcqOption] : "Not Selected";
    }

    // Save the result to state
    const newSummaryItem: SummaryItem = {
      question: questionData,
      isCorrect: correct,
      userAnswer: userAnswer,
    };

    setQuizSummary(prevSummary => {
      // Check if we are just updating an existing item 
      const existingIndex = prevSummary.findIndex(item => item.question.id === questionData.id);
      if (existingIndex > -1) {
        // If found, update the item
        const newSummary = [...prevSummary];
        newSummary[existingIndex] = newSummaryItem;
        return newSummary;
      }
      // Otherwise, append the new item
      return [...prevSummary, newSummaryItem];
    });

    setIsCorrect(correct)
    setIsAnswerChecked(true)
  }

  // --- Modal Handlers ---
  const handleNeedMoreTime = () => {
    setShowTimeUpModal(false)
    setTimeRemaining(INITIAL_TIME_SECONDS) // Reset timer to full time
  }

  const handleModalNextQuestion = () => {
    setShowTimeUpModal(false)
    // Check answer and proceed (this mimics clicking the Check Answer button, then Next)
    handleCheckAnswer() 
    setTimeout(handleNextQuestion, 500) // Small delay to show feedback before moving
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
  
  // --- Time Up Modal Component ---
  const TimeUpModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl border-4 border-[#58CC02]">
        <h3 className="text-3xl font-extrabold text-[#FF4B4B] mb-4">Time's Up!</h3>
        <p className="text-lg text-gray-700 mb-6">
          Your 3 minutes for this question have finished. What would you like to do?
        </p>
        <div className="space-y-3">
          <Button
            className="w-full h-12 bg-[#FFC800] hover:bg-[#FFC800]/90 text-white text-base rounded-2xl font-bold shadow-lg"
            onClick={handleNeedMoreTime}
          >
            Need More Time (Reset Timer)
          </Button>
          <Button
            className="w-full h-12 bg-[#58CC02] hover:bg-[#58CC02]/90 text-white text-base rounded-2xl font-bold shadow-lg"
            onClick={handleModalNextQuestion}
          >
            Check & Move to Next Question →
          </Button>
        </div>
      </div>
    </div>
  )

  // --- Main Render ---

  // Conditional Rendering for the Summary Page
  if (isQuizFinished) {
    return (
      <QuizSummary
        summary={quizSummary}
        questionContent={questionContent}
        onRetry={handleRetryQuiz}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {showTimeUpModal && <TimeUpModal />}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        {/* Header with Timer and Toggle */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 md:gap-4">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Quiz Time!</h1>
          </div>
          <div className="flex items-center gap-4">
            {/* Timer Display */}
            <div className={`px-5 py-2 rounded-2xl shadow-lg transition-colors ${
                isTimerEnabled ? 'bg-[#FFC800] text-white' : 'bg-gray-300 text-gray-600'
            }`}>
              <span className="font-mono text-lg font-bold">{formatTime(timeRemaining)}</span>
            </div>
            {/* Timer Toggle Button */}
            <Button
              onClick={() => setIsTimerEnabled(!isTimerEnabled)}
              className={`text-sm font-semibold rounded-2xl h-10 w-28 ${
                isTimerEnabled
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              {isTimerEnabled ? "Timer: ON" : "Timer: OFF"}
            </Button>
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
        <div className="bg-[#58CC02] border-2 border-[#58CC02] shadow-lg rounded-3xl p-5 mb-4 text-white">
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
          {/* Previous button */}
          <Button
            variant="outline"
            className="flex-1 h-12 text-base rounded-2xl border-2 font-semibold"
            onClick={handlePreviousQuestion}
            disabled={currentQuestion === 1}
          >
            ← Previous
          </Button>

          {/* Main action area */}
          {!isAnswerChecked ? (
            // Before checking
            <Button
              className="flex-1 h-12 bg-[#58CC02] hover:bg-[#58CC02]/90 text-white text-base rounded-2xl font-bold shadow-lg"
              onClick={handleCheckAnswer}
              disabled={questionData.type === "mcq" && selectedMcqOption === null}
            >
              Check Answer
            </Button>
          ) : isCorrect ? (
            // After correct answer
            <Button
              className="flex-1 h-12 bg-[#58CC02] hover:bg-[#58CC02]/90 text-white text-base rounded-2xl font-bold shadow-lg"
              onClick={handleNextQuestion}
              disabled={currentQuestion >= MAX_QUESTION}
            >
              {currentQuestion >= MAX_QUESTION ? "Finish Quiz" : "Next Question →"}
            </Button>
          ) : (
            // ❌ Wrong answer → show both buttons
            <div className="flex flex-1 gap-3">
              <Button
                className="flex-1 h-12 bg-[#CE82FF] hover:bg-[#CE82FF]/90 text-white text-base rounded-2xl font-bold shadow-lg"
                onClick={handleTryAgain}
              >
                Try Again
              </Button>
              <Button
                className="flex-1 h-12 bg-[#58CC02] hover:bg-[#58CC02]/90 text-white text-base rounded-2xl font-bold shadow-lg"
                onClick={handleNextQuestion}
                disabled={currentQuestion >= MAX_QUESTION}
              >
                {currentQuestion >= MAX_QUESTION ? "Finish Quiz" : "Next Question →"}
              </Button>
            </div>
          )}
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