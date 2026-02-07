"use client"

import { useState, useCallback } from "react"
import { questions, calculateAnimalResult, type AnimalResult } from "@/lib/quiz-data"
import { QuizProgress } from "@/components/quiz-progress"
import { QuestionCard } from "@/components/question-card"
import { QuizResult } from "@/components/quiz-result"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, PawPrint } from "lucide-react"

type Phase = "intro" | "quiz" | "result"

export function Quiz() {
  const [phase, setPhase] = useState<Phase>("intro")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, { dimension: string; value: string }>>({})
  const [result, setResult] = useState<AnimalResult | null>(null)

  const handleStart = useCallback(() => {
    setPhase("quiz")
    setCurrentIndex(0)
    setAnswers({})
    setResult(null)
  }, [])

  const handleSelect = useCallback(
    (dimension: string, value: string) => {
      setAnswers((prev) => ({
        ...prev,
        [questions[currentIndex].id]: { dimension, value },
      }))
    },
    [currentIndex],
  )

  const handleNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      const animalResult = calculateAnimalResult(answers)
      setResult(animalResult)
      setPhase("result")
    }
  }, [currentIndex, answers])

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1)
    }
  }, [currentIndex])

  const currentQuestion = questions[currentIndex]
  const hasAnswered = currentQuestion ? answers[currentQuestion.id] !== undefined : false
  const isFirstQuestion = currentIndex === 0
  const isLastQuestion = currentIndex === questions.length - 1

  if (phase === "intro") {
    return (
      <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background px-6">
        {/* Subtle decorative rings */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-primary/[0.06]" />
        <div className="pointer-events-none absolute -left-24 -bottom-24 h-[320px] w-[320px] rounded-full border border-primary/[0.06]" />
        <div className="pointer-events-none absolute right-12 bottom-32 h-[180px] w-[180px] rounded-full border border-primary/[0.04]" />

        <div className="relative flex w-full max-w-md flex-col items-center gap-12 py-16 text-center">
          {/* Minimal icon mark */}
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <PawPrint className="h-7 w-7 text-primary" strokeWidth={1.8} />
          </div>

          {/* Headline */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              {"Soul Animal Quiz"}
            </p>
            <h1 className="text-4xl font-bold leading-tight text-foreground md:text-5xl text-balance">
              {"你的灵魂"}
              <br />
              {"是哪种动物？"}
            </h1>
            <p className="max-w-xs text-base leading-relaxed text-muted-foreground">
              {"12 道趣味选择，发现你内心深处的动物灵魂"}
            </p>
          </div>

          {/* Minimal info pills */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full border border-border bg-card px-4 py-1.5 text-xs text-muted-foreground">
              {"性格分析"}
            </span>
            <span className="rounded-full border border-border bg-card px-4 py-1.5 text-xs text-muted-foreground">
              {"适合职业"}
            </span>
            <span className="rounded-full border border-border bg-card px-4 py-1.5 text-xs text-muted-foreground">
              {"灵魂伴侣"}
            </span>
          </div>

          {/* CTA */}
          <Button
            size="lg"
            onClick={handleStart}
            className="h-13 w-full max-w-[240px] gap-2.5 rounded-full text-base font-medium shadow-lg shadow-primary/20 transition-shadow hover:shadow-xl hover:shadow-primary/25"
          >
            {"开始探索"}
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Footer note */}
          <p className="text-xs text-muted-foreground/60">
            {"跟随直觉作答 \u00B7 没有对错之分 \u00B7 随时可返回修改"}
          </p>
        </div>
      </div>
    )
  }

  if (phase === "result" && result) {
    return <QuizResult result={result} onRestart={handleStart} />
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-4 py-8">
      <div className="flex w-full max-w-lg flex-col gap-6">
        <QuizProgress current={currentIndex} total={questions.length} />

        <div className="rounded-2xl bg-card p-6 shadow-sm border border-border md:p-8">
          <QuestionCard
            question={currentQuestion}
            selectedAnswer={answers[currentQuestion.id] ?? null}
            onSelect={handleSelect}
          />
        </div>

        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={isFirstQuestion}
            className="gap-2 bg-transparent"
          >
            <ChevronLeft className="h-4 w-4" />
            {"上一题"}
          </Button>

          <span className="text-sm text-muted-foreground">
            {currentIndex + 1} / {questions.length}
          </span>

          <Button onClick={handleNext} disabled={!hasAnswered} className="gap-2">
            {isLastQuestion ? "查看结果" : "下一题"}
            {!isLastQuestion && <ChevronRight className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  )
}
