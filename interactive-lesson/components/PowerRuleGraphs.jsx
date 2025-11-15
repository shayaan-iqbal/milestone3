"use client";

import React, { useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";

export default function PowerRuleGraphs() {
  const [selected, setSelected] = useState("x^3");

  // plain JS objects (no TypeScript types)
  const functions = {
    "x^2": (x) => x * x,
    "x^3": (x) => x * x * x,
    "sin(x)": (x) => Math.sin(x),
    "cos(x)": (x) => Math.cos(x),
    "e^x": (x) => Math.exp(x),
  };

  const derivatives = {
    "x^2": (x) => 2 * x,
    "x^3": (x) => 3 * x * x,
    "sin(x)": (x) => Math.cos(x),
    "cos(x)": (x) => -Math.sin(x),
    "e^x": (x) => Math.exp(x),
  };

  const latexFns = {
    "x^2": "x^{2}",
    "x^3": "x^{3}",
    "sin(x)": "\\sin(x)",
    "cos(x)": "\\cos(x)",
    "e^x": "e^{x}",
  };

  const latexDerivs = {
    "x^2": "2x",
    "x^3": "3x^{2}",
    "sin(x)": "\\cos(x)",
    "cos(x)": "-\\sin(x)",
    "e^x": "e^{x}",
  };

  const data = useMemo(() => {
    const pts = [];
    for (let x = -5; x <= 5; x += 0.1) {
      const fx = functions[selected](x);
      const dx = derivatives[selected](x);
      pts.push({
        // nicer x labels
        x: Number(x.toFixed(2)),
        // avoid ugly float tails
        f: Number(fx.toFixed(4)),
        d: Number(dx.toFixed(4)),
      });
    }
    return pts;
  }, [selected]);

  return (
    <div className="max-w-4xl mx-auto py-10">
      <Card className="shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">
            Function vs Derivative (Graphs)
          </CardTitle>
        </CardHeader>

        <CardContent>
          {/* Dropdown + Reset */}
          <div className="flex items-center gap-4 mb-6">
            <Select value={selected} onValueChange={setSelected}>
              <SelectTrigger className="w-[180px]">
                <SelectValue asChild>
                  <div className="whitespace-normal overflow-visible text-wrap">
                    <InlineMath math={`f(x) = ${latexFns[selected]}`} />
                  </div>
                </SelectValue>
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="x^2">
                  <InlineMath math="f(x) = x^{2}" />
                </SelectItem>
                <SelectItem value="x^3">
                  <InlineMath math="f(x) = x^{3}" />
                </SelectItem>
                <SelectItem value="sin(x)">
                  <InlineMath math="f(x) = \sin(x)" />
                </SelectItem>
                <SelectItem value="cos(x)">
                  <InlineMath math="f(x) = \cos(x)" />
                </SelectItem>
                <SelectItem value="e^x">
                  <InlineMath math="f(x) = e^{x}" />
                </SelectItem>
              </SelectContent>
            </Select>

            <Button onClick={() => setSelected("x^3")}>Reset</Button>
          </div>

          {/* ---------------- FUNCTION GRAPH ---------------- */}
          <Card className="mb-8 p-4 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">
                <span className="mr-2">Before:</span>
                <InlineMath math={`f(x) = ${latexFns[selected]}`} />
              </h2>

              <div className="text-sm text-gray-700">
                <InlineMath math={`f'(x) = ${latexDerivs[selected]}`} />
              </div>
            </div>

            <div style={{ width: "100%", height: 350 }}>
              <ResponsiveContainer>
                <LineChart
                  data={data}
                  margin={{ top: 20, right: 30, bottom: 20, left: 30 }}
                >
                  <CartesianGrid strokeDasharray="4 4" />
                  <XAxis
                    dataKey="x"
                    type="number"
                    domain={[-5, 5]}
                    ticks={[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis tick={{ fontSize: 12 }} tickCount={7} />
                  <Tooltip
                    formatter={(value, name) => {
                      const formatted = Number(value).toFixed(2);
                      if (name === "f") return [formatted, "f(x)"];
                      if (name === "d") return [formatted, "f'(x)"];
                      return [formatted, name];
                    }}
                    labelFormatter={(label) =>
                      `x = ${Number(label).toFixed(2)}`
                    }
                  />
                  <Line
                    type="monotone"
                    dataKey="f"
                    stroke="#ff4d4d"
                    strokeWidth={2}
                    dot={false}
                    name="f"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* ---------------- DERIVATIVE GRAPH ---------------- */}
          <Card className="p-4 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">
                <span className="mr-2">After:</span>
                <InlineMath math={`f'(x) = ${latexDerivs[selected]}`} />
              </h2>

              <div className="text-sm text-gray-700">
                <InlineMath math={`f(x) = ${latexFns[selected]}`} />
              </div>
            </div>

            <div style={{ width: "100%", height: 350 }}>
              <ResponsiveContainer>
                <LineChart
                  data={data}
                  margin={{ top: 20, right: 30, bottom: 20, left: 30 }}
                >
                  <CartesianGrid strokeDasharray="4 4" />
                  <XAxis
                    dataKey="x"
                    type="number"
                    domain={[-5, 5]}
                    ticks={[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis tick={{ fontSize: 12 }} tickCount={7} />
                  <Tooltip
                    formatter={(value, name) => {
                      const formatted = Number(value).toFixed(2);
                      if (name === "f") return [formatted, "f(x)"];
                      if (name === "d") return [formatted, "f'(x)"];
                      return [formatted, name];
                    }}
                    labelFormatter={(label) =>
                      `x = ${Number(label).toFixed(2)}`
                    }
                  />
                  <Line
                    type="monotone"
                    dataKey="d"
                    stroke="#0077ff"
                    strokeWidth={2}
                    dot={false}
                    name="d"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}
