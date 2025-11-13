"use client"

import { useEffect, useRef } from "react"

interface CalculusGraphProps {
  slope: number
  correctSlope?: number
  showCorrect?: boolean
  questionType?: "derivative" | "maximum"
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

    // Graph bounds
    const xMin = -0.5
    const xMax = 5
    const yMin = -1
    const yMax = 10

    // Convert graph coordinates to canvas coordinates
    const toCanvasX = (x: number) => ((x - xMin) / (xMax - xMin)) * width
    const toCanvasY = (y: number) => height - ((y - yMin) / (yMax - yMin)) * height

    // Clear canvas with dark gray background for contrast
    ctx.fillStyle = "#2a2a2a"
    ctx.fillRect(0, 0, width, height)

    // Draw grid lines - more visible on dark background
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)"
    ctx.lineWidth = 1

    // Vertical grid lines
    for (let x = Math.ceil(xMin); x <= xMax; x++) {
      const canvasX = toCanvasX(x)
      ctx.beginPath()
      ctx.moveTo(canvasX, 0)
      ctx.lineTo(canvasX, height)
      ctx.stroke()
    }

    // Horizontal grid lines
    for (let y = Math.ceil(yMin); y <= yMax; y++) {
      const canvasY = toCanvasY(y)
      ctx.beginPath()
      ctx.moveTo(0, canvasY)
      ctx.lineTo(width, canvasY)
      ctx.stroke()
    }

    // Draw axes (thicker lines) - brighter on dark background
    ctx.strokeStyle = "rgba(255, 255, 255, 0.7)"
    ctx.lineWidth = 2

    // X-axis (y = 0)
    if (yMin <= 0 && yMax >= 0) {
      const y0 = toCanvasY(0)
      ctx.beginPath()
      ctx.moveTo(0, y0)
      ctx.lineTo(width, y0)
      ctx.stroke()
    }

    // Y-axis (x = 0)
    if (xMin <= 0 && xMax >= 0) {
      const x0 = toCanvasX(0)
      ctx.beginPath()
      ctx.moveTo(x0, 0)
      ctx.lineTo(x0, height)
      ctx.stroke()
    }

    // Draw axis labels - bright white for dark background
    ctx.fillStyle = "#ffffff"
    ctx.font = "bold 14px system-ui"
    ctx.textAlign = "center"
    ctx.textBaseline = "top"

    // X-axis labels
    for (let x = Math.ceil(xMin); x <= xMax; x++) {
      if (x === 0) continue
      const canvasX = toCanvasX(x)
      const canvasY = toCanvasY(0)
      ctx.fillText(x.toString(), canvasX, canvasY + 5)
    }

    // Y-axis labels
    ctx.textAlign = "right"
    ctx.textBaseline = "middle"
    for (let y = Math.ceil(yMin); y <= yMax; y++) {
      if (y === 0) continue
      const canvasX = toCanvasX(0)
      const canvasY = toCanvasY(y)
      ctx.fillText(y.toString(), canvasX - 8, canvasY)
    }

    // Define function based on question type
    const f = questionType === "derivative"
      ? (x: number) => x * x  // f(x) = x²
      : (x: number) => -x * x + 4 * x  // f(x) = -x² + 4x

    // Plot function curve in bright cyan - high contrast on dark background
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

    if (questionType === "derivative") {
      // Draw user's tangent line in bright gold
      const x0 = 2
      const y0 = f(x0)

      // Calculate line endpoints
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

      // Draw correct tangent line (dashed) in bright green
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

      // Draw point at (2, f(2))
      const x0Val = 2
      const y0Val = f(x0Val)
      ctx.fillStyle = "#FF4B4B"
      ctx.beginPath()
      ctx.arc(toCanvasX(x0Val), toCanvasY(y0Val), 6, 0, Math.PI * 2)
      ctx.fill()

      // Add white outline to point
      ctx.strokeStyle = "white"
      ctx.lineWidth = 2
      ctx.stroke()
    } else {
      // Draw horizontal line at y-value in bright gold
      ctx.strokeStyle = "#FFD700"
      ctx.lineWidth = 4
      ctx.setLineDash([8, 5])
      ctx.beginPath()
      ctx.moveTo(toCanvasX(xMin), toCanvasY(yValue))
      ctx.lineTo(toCanvasX(xMax), toCanvasY(yValue))
      ctx.stroke()
      ctx.setLineDash([])

      // Draw correct maximum line (solid bright green)
      if (showCorrect) {
        ctx.strokeStyle = "#00FF88"
        ctx.lineWidth = 4
        ctx.beginPath()
        ctx.moveTo(toCanvasX(xMin), toCanvasY(correctSlope))
        ctx.lineTo(toCanvasX(xMax), toCanvasY(correctSlope))
        ctx.stroke()
      }

      // Draw maximum point at (2, 4)
      const maxX = 2
      const maxY = f(maxX)
      ctx.fillStyle = "#FF4B4B"
      ctx.beginPath()
      ctx.arc(toCanvasX(maxX), toCanvasY(maxY), 6, 0, Math.PI * 2)
      ctx.fill()

      // Add white outline to point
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
