"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ReactFlow, Node, Edge, Background } from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { useMemo, useState, useEffect } from "react"

export default function CourseHomePage() {
  const topicsData = [
    { id: "pre-calc", name: "Pre-Calculus", progress: 100, position: { x: 250, y: 30 } },
    { id: "limits", name: "Limits & Continuity", progress: 85, position: { x: 250, y: 140 } },
    { id: "basic-deriv", name: "Basic Derivatives", progress: 90, position: { x: 250, y: 250 } },
    { id: "product", name: "Product Rule", progress: 75, position: { x: 100, y: 370 } },
    { id: "quotient", name: "Quotient Rule", progress: 60, position: { x: 400, y: 370 } },
    { id: "chain", name: "Chain Rule", progress: 70, position: { x: 250, y: 480 } },
    { id: "implicit", name: "Implicit Differentiation", progress: 45, position: { x: 20, y: 620 } },
    { id: "related", name: "Related Rates", progress: 30, position: { x: 250, y: 620 } },
    { id: "optimization", name: "Optimization", progress: 55, position: { x: 480, y: 620 } },
    { id: "basic-int", name: "Basic Integration", progress: 40, position: { x: 250, y: 750 } },
    { id: "u-sub", name: "U-Substitution", progress: 25, position: { x: 250, y: 860 } },
  ]

  const getNodeColor = (progress: number, topicId: string) => {
    // Assign colors based on topic type for variety
    const colorMap: { [key: string]: string } = {
      "pre-calc": "#1CB0F6",      // Blue
      "limits": "#58CC02",         // Green
      "basic-deriv": "#CE82FF",    // Purple
      "product": "#FF4B4B",        // Red
      "quotient": "#FFC800",       // Yellow
      "chain": "#1CB0F6",          // Blue
      "implicit": "#58CC02",       // Green
      "related": "#CE82FF",        // Purple
      "optimization": "#FF4B4B",   // Red
      "basic-int": "#FFC800",      // Yellow
      "u-sub": "#1CB0F6",          // Blue
    }

    if (progress === 0) return "#E5E7EB" // Gray for not started
    return colorMap[topicId] || "#58CC02"
  }

  const nodes: Node[] = useMemo(
    () =>
      topicsData.map((topic) => ({
        id: topic.id,
        type: "default",
        position: topic.position,
        data: {
          label: (
            <div className="text-center px-4 py-2">
              <div className="font-bold text-sm">{topic.name}</div>
            </div>
          )
        },
        style: {
          background: getNodeColor(topic.progress, topic.id),
          color: topic.progress > 0 ? "white" : "#6B7280",
          border: "3px solid",
          borderColor: topic.progress === 100 ? "white" : getNodeColor(topic.progress, topic.id),
          borderRadius: "16px",
          padding: "12px",
          fontSize: "13px",
          fontWeight: "700",
          width: 180,
          boxShadow: topic.progress > 0 ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" : "none",
        },
      })),
    []
  )

  const edges: Edge[] = useMemo(
    () => [
      { id: "e1", source: "pre-calc", target: "limits", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e2", source: "limits", target: "basic-deriv", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e3", source: "basic-deriv", target: "product", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e4", source: "basic-deriv", target: "quotient", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e5", source: "product", target: "chain", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e6", source: "quotient", target: "chain", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e7", source: "chain", target: "implicit", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e8", source: "chain", target: "related", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e9", source: "chain", target: "optimization", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e10", source: "implicit", target: "basic-int", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e11", source: "related", target: "basic-int", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e12", source: "optimization", target: "basic-int", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
      { id: "e13", source: "basic-int", target: "u-sub", animated: false, style: { stroke: "hsl(var(--border))", strokeWidth: 2, strokeDasharray: "5,5" } },
    ],
    []
  )

  // Generate activity data (GitHub-style) - using useState to avoid hydration errors
  const [activityData, setActivityData] = useState<Array<{ week: number; day: number; intensity: number }>>([])

  useEffect(() => {
    const weeks = 12
    const daysPerWeek = 7
    const data = []
    for (let week = 0; week < weeks; week++) {
      for (let day = 0; day < daysPerWeek; day++) {
        const intensity = Math.floor(Math.random() * 5)
        data.push({ week, day, intensity })
      }
    }
    setActivityData(data)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Calculus Roadmap</h1>
          <img
            src="/regular-mode.png"
            alt="Mascot"
            className="w-24 h-24 object-contain hidden lg:block"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left side - React Flow Chart */}
          <Card className="lg:col-span-3 border-2 shadow-lg">
            <CardContent className="p-0">
              <div style={{ height: "800px" }}>
                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  fitView
                  proOptions={{ hideAttribution: true }}
                  nodesDraggable={false}
                  nodesConnectable={false}
                  elementsSelectable={false}
                  panOnDrag={false}
                  zoomOnScroll={false}
                  preventScrolling={false}
                >
                  <Background />
                </ReactFlow>
              </div>
            </CardContent>
          </Card>

          {/* Right side - Activity Tracker and Progress */}
          <div className="space-y-5">
            {/* GitHub-style Activity Grid */}
            <div className="bg-[#1CB0F6] border-2 border-[#1CB0F6] shadow-lg rounded-3xl">
              <div className="p-5 pb-3">
                <h3 className="text-lg font-bold text-white">Activity</h3>
              </div>
              <div className="px-5 pb-5">
                <div className="grid grid-cols-12 gap-1">
                  {activityData.map((day, index) => {
                    const intensity = day.intensity
                    const bgColor =
                      intensity === 0 ? "bg-white/10" :
                      intensity === 1 ? "bg-white/30" :
                      intensity === 2 ? "bg-white/50" :
                      intensity === 3 ? "bg-white/70" :
                      "bg-white"
                    return (
                      <div
                        key={index}
                        className={`w-full aspect-square rounded-sm ${bgColor}`}
                        title={`Week ${day.week + 1}, Day ${day.day + 1}: ${intensity} activities`}
                      />
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Progress Bars */}
            <div className="bg-[#58CC02] border-2 border-[#58CC02] shadow-lg rounded-3xl">
              <div className="p-5 pb-3">
                <h3 className="text-lg font-bold text-white">Progress</h3>
              </div>
              <div className="px-5 pb-5 space-y-3">
                {topicsData.map((topic) => (
                  <div key={topic.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-white">{topic.name}</span>
                      <span className="text-white font-bold">{topic.progress}%</span>
                    </div>
                    <div className="bg-white/20 rounded-full h-2 overflow-hidden">
                      <div className="bg-white h-full rounded-full" style={{ width: `${topic.progress}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
