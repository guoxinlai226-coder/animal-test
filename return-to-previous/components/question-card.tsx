"use client"

import type { Question } from "@/lib/quiz-data"
import { cn } from "@/lib/utils"

interface QuestionCardProps {
  question: Question
  selectedAnswer: { dimension: string; value: string } | null
  onSelect: (dimension: string, value: string) => void
}

export function QuestionCard({ question, selectedAnswer, onSelect }: QuestionCardProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          {question.id}
        </span>
        <h2 className="text-lg font-medium text-card-foreground leading-relaxed text-balance md:text-xl">
          {question.text}
        </h2>
      </div>
      <div className="flex flex-col gap-3">
        {question.options.map((option) => {
          const isSelected = selectedAnswer?.value === option.value
          return (
            <button
              key={option.label}
              type="button"
              onClick={() => onSelect(option.dimension, option.value)}
              className={cn(
                "flex items-start gap-4 rounded-xl border-2 p-4 text-left transition-all duration-200 md:p-5",
                isSelected
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border bg-card hover:border-primary/40 hover:shadow-sm",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground",
                )}
              >
                {option.label}
              </span>
              <span
                className={cn(
                  "pt-1 text-base leading-relaxed",
                  isSelected ? "text-card-foreground font-medium" : "text-muted-foreground",
                )}
              >
                {option.text}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
