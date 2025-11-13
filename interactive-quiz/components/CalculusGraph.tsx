"use client"

import { useEffect, useRef } from "react"

interface CalculusGraphProps {
  slope: number
  correctSlope?: number
  showCorrect?: boolean
  questionType?: "derivative" | "maximum" | "minimum" | "mcq_tangent" | "integral" // Added "integral"
  yValue?: number
}

export function CalculusGraph({
  slope,
  correctSlope = 4,
  showCorrect = false,
  questionType = "derivative",
  yValue = 0
}: CalculusGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * window.devicePixelRatio
    canvas.height = rect.height * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    const width = rect.width
    const height = rect.height

    // --- Graph Bounds Setup ---
    let xMin = -0.5
    let xMax = 5
    let yMin = -1
    let yMax = 10
    
    let xStep = 1
    let yStep = 1

    if (questionType === "mcq_tangent") {
        // Bounds for sin(x)
        xMin = -1.5 * Math.PI / 2
        xMax = 1.5 * Math.PI / 2
        yMin = -1.5
        yMax = 1.5
        xStep = Math.PI / 4
        yStep = 0.5
    } else if (questionType === "integral") {
        // Bounds for f(x) = x+1
        xMin = -2
        xMax = 4
        yMin = -1
        yMax = 5
        xStep = 1
        yStep = 1
    }

    // Convert graph coordinates to canvas coordinates
    const toCanvasX = (x: number) => ((x - xMin) / (xMax - xMin)) * width
    const toCanvasY = (y: number) => height - ((y - yMin) / (yMax - yMin)) * height

    // --- Drawing Setup (Axes, Grid, Labels) ---

    // Clear canvas
    ctx.fillStyle = "#2a2a2a"
    ctx.fillRect(0, 0, width, height)

    // Draw grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)"
    ctx.lineWidth = 1
    
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
      if (Math.abs(x) < 0.01 && questionType === "mcq_tangent") continue;
      const canvasX = toCanvasX(x)
      ctx.beginPath(); ctx.moveTo(canvasX, 0); ctx.lineTo(canvasX, height); ctx.stroke()
    }
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
      if (Math.abs(y) < 0.01 && questionType === "mcq_tangent") continue;
      const canvasY = toCanvasY(y)
      ctx.beginPath(); ctx.moveTo(0, canvasY); ctx.lineTo(width, canvasY); ctx.stroke()
    }

    // Draw axes
    ctx.strokeStyle = "rgba(255, 255, 255, 0.7)"
    ctx.lineWidth = 2
    if (yMin <= 0 && yMax >= 0) {
      const y0 = toCanvasY(0)
      ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(width, y0); ctx.stroke()
    }
    if (xMin <= 0 && xMax >= 0) {
      const x0 = toCanvasX(0)
      ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0, height); ctx.stroke()
    }

    // Draw axis labels
    ctx.fillStyle = "#ffffff"
    ctx.font = "bold 14px system-ui"
    ctx.textAlign = "center"
    ctx.textBaseline = "top"
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax; x += xStep) {
      if (Math.abs(x) < 0.01) continue
      const canvasX = toCanvasX(x)
      const canvasY = toCanvasY(0)
      ctx.fillText(questionType === "mcq_tangent" ? (x / (Math.PI / 2)).toFixed(1) + "\\pi/2" : x.toFixed(0).toString(), canvasX, canvasY + 5)
    }
    ctx.textAlign = "right"
    ctx.textBaseline = "middle"
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax; y += yStep) {
      if (Math.abs(y) < 0.01) continue
      const canvasX = toCanvasX(0)
      const canvasY = toCanvasY(y)
      ctx.fillText(y.toFixed(0).toString(), xMin <= 0 && xMax >= 0 ? canvasX - 8 : width - 8, canvasY)
    }

    // --- Function Plotting ---

    let f: (x: number) => number;
    let criticalX: number = 0;
    let criticalY: number = 0;

    if (questionType === "derivative") {
      f = (x: number) => x * x
      criticalX = 2
      criticalY = f(criticalX)
    } else if (questionType === "maximum") {
      f = (x: number) => -x * x + 4 * x
      criticalX = 2
      criticalY = f(criticalX)
    } else if (questionType === "minimum") {
      f = (x: number) => (x - 3) * (x - 3) + 1
      criticalX = 3
      criticalY = f(criticalX)
    } else if (questionType === "mcq_tangent") {
      f = (x: number) => Math.sin(x) 
      criticalX = 0
      criticalY = f(criticalX)
    } else if (questionType === "integral") {
        f = (x: number) => x + 1 // Q5 function
        criticalX = 3 // Use upper bound for point highlight
        criticalY = f(criticalX)
    } else {
      f = (x: number) => x
      criticalX = 0
      criticalY = 0
    }

    // Plot function curve
    ctx.strokeStyle = "#00D9FF"
    ctx.lineWidth = 4
    ctx.beginPath()

    const step = (xMax - xMin) / 200
    for (let x = xMin; x <= xMax; x += step) {
      const y = f(x)
      const canvasX = toCanvasX(x)
      const canvasY = toCanvasY(y)

      if (x === xMin) {
        ctx.moveTo(canvasX, canvasY)
      } else {
        ctx.lineTo(canvasX, canvasY)
      }
    }
    ctx.stroke()

    // --- Question-Specific Drawings ---

    if (questionType === "derivative") {
      // Draw user's tangent line (bright gold)
      const x0 = 2
      const y0 = f(x0)

      const lineXMin = xMin
      const lineXMax = xMax
      const lineYMin = y0 + slope * (lineXMin - x0)
      const lineYMax = y0 + slope * (lineXMax - x0)

      ctx.strokeStyle = "#FFD700"
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(toCanvasX(lineXMin), toCanvasY(lineYMin))
      ctx.lineTo(toCanvasX(lineXMax), toCanvasY(lineYMax))
      ctx.stroke()

      // Draw correct tangent line (dashed bright green)
      if (showCorrect) {
        const correctYMin = y0 + correctSlope * (lineXMin - x0)
        const correctYMax = y0 + correctSlope * (lineXMax - x0)

        ctx.strokeStyle = "#00FF88"
        ctx.lineWidth = 4
        ctx.setLineDash([10, 5])
        ctx.beginPath()
        ctx.moveTo(toCanvasX(lineXMin), toCanvasY(correctYMin))
        ctx.lineTo(toCanvasX(lineXMax), toCanvasY(correctYMax))
        ctx.stroke()
        ctx.setLineDash([])
      }
    } else if (questionType === "maximum" || questionType === "minimum") {
      // Draw horizontal line at user's y-value (bright gold, dashed)
      ctx.strokeStyle = "#FFD700"
      ctx.lineWidth = 4
      ctx.setLineDash([8, 5])
      ctx.beginPath()
      ctx.moveTo(toCanvasX(xMin), toCanvasY(yValue))
      ctx.lineTo(toCanvasX(xMax), toCanvasY(yValue))
      ctx.stroke()
      ctx.setLineDash([])

      // Draw correct max/min line (solid bright green)
      if (showCorrect) {
        ctx.strokeStyle = "#00FF88"
        ctx.lineWidth = 4
        ctx.beginPath()
        ctx.moveTo(toCanvasX(xMin), toCanvasY(correctSlope)) // correctSlope holds the correct y-value
        ctx.lineTo(toCanvasX(xMax), toCanvasY(correctSlope))
        ctx.stroke()
      }
    } else if (questionType === "mcq_tangent") {
        // Draw the correct tangent line for the MCQ (Slope = 1 at x=0 for sin(x))
        const x0 = 0
        const y0 = f(x0)
        const mcqCorrectSlope = 1 // cos(0) = 1

        const lineXMin = -1.5 
        const lineXMax = 1.5
        const lineYMin = y0 + mcqCorrectSlope * (lineXMin - x0)
        const lineYMax = y0 + mcqCorrectSlope * (lineXMax - x0)

        ctx.strokeStyle = "#00FF88"
        ctx.lineWidth = 4
        ctx.setLineDash([10, 5])
        ctx.beginPath()
        ctx.moveTo(toCanvasX(lineXMin), toCanvasY(lineYMin))
        ctx.lineTo(toCanvasX(lineXMax), toCanvasY(lineYMax))
        ctx.stroke()
        ctx.setLineDash([])
    } else if (questionType === "integral") {
        // Highlight area under the curve f(x)=x+1 from x=-1 to x=3 (Q5)
        const integralXStart = -1
        const integralXEnd = 3
        const zeroY = toCanvasY(0)
        
        ctx.fillStyle = "rgba(0, 255, 136, 0.4)" // Bright green fill

        ctx.beginPath()
        ctx.moveTo(toCanvasX(integralXStart), zeroY)

        const integralStep = (integralXEnd - integralXStart) / 100
        for (let x = integralXStart; x <= integralXEnd; x += integralStep) {
            const y = f(x)
            ctx.lineTo(toCanvasX(x), toCanvasY(y))
        }

        ctx.lineTo(toCanvasX(integralXEnd), zeroY)
        ctx.closePath()
        ctx.fill()
        
        // Draw vertical lines at bounds
        ctx.strokeStyle = "rgba(255, 255, 255, 0.8)"
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(toCanvasX(integralXStart), zeroY); ctx.lineTo(toCanvasX(integralXStart), toCanvasY(f(integralXStart))); ctx.stroke()
        ctx.moveTo(toCanvasX(integralXEnd), zeroY); ctx.lineTo(toCanvasX(integralXEnd), toCanvasY(f(integralXEnd))); ctx.stroke()

    }

    // Draw the critical/point of interest (red point)
    if (questionType !== "integral") {
      ctx.fillStyle = "#FF4B4B"
      ctx.beginPath()
      ctx.arc(toCanvasX(criticalX), toCanvasY(criticalY), 6, 0, Math.PI * 2)
      ctx.fill()
      
      // Add white outline to critical point
      ctx.strokeStyle = "white"
      ctx.lineWidth = 2
      ctx.stroke()
    }
  }, [slope, correctSlope, showCorrect, questionType, yValue])

  return (
    <div className="w-full h-full min-h-[400px] relative rounded-2xl overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: "block" }}
      />
    </div>
  )
}