"use client"

import Image from "next/image"
import type { AnimalResult } from "@/lib/quiz-data"
import { Button } from "@/components/ui/button"
import { PawPrint, Briefcase, Heart, RotateCcw, Sparkles } from "lucide-react"

interface QuizResultProps {
  result: AnimalResult
  onRestart: () => void
}

export function QuizResult({ result, onRestart }: QuizResultProps) {
  return (
    <div className="min-h-svh bg-background px-4 py-10">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-8">
        {/* Animal Image & Name */}
        <div className="relative overflow-hidden rounded-2xl border border-border shadow-sm">
          <Image
            src={result.image || "/placeholder.svg"}
            alt={result.name}
            width={600}
            height={400}
            className="w-full object-cover aspect-[3/2]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
            <p className="mb-1 text-sm font-medium tracking-widest text-primary-foreground/80 uppercase">
              {"你的灵魂动物是"}
            </p>
            <h1 className="text-4xl font-bold text-primary-foreground md:text-5xl">
              {result.name}
            </h1>
            <p className="mt-2 text-base text-primary-foreground/90">{result.tagline}</p>
          </div>
        </div>

        {/* Personality Analysis */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-card-foreground">{"性格分析"}</h2>
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">{result.personality}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {result.traits.map((trait) => (
              <span
                key={trait}
                className="rounded-full px-4 py-1.5 text-sm font-medium"
                style={{
                  backgroundColor: `${result.color}15`,
                  color: result.color,
                }}
              >
                {trait}
              </span>
            ))}
          </div>
        </section>

        {/* Career */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-card-foreground">{"适合职业"}</h2>
          </div>
          <p className="mb-4 text-base leading-relaxed text-muted-foreground">
            {result.careerDescription}
          </p>
          <div className="grid grid-cols-2 gap-3">
            {result.careers.map((career) => (
              <div
                key={career}
                className="flex items-center gap-2 rounded-xl border border-border bg-secondary/50 p-3"
              >
                <PawPrint className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm font-medium text-card-foreground">{career}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Partner Animal */}
        <section className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
          <div className="p-6">
            <div className="mb-4 flex items-center gap-2">
              <Heart className="h-5 w-5 text-accent" />
              <h2 className="text-lg font-bold text-card-foreground">{"最佳灵魂伴侣"}</h2>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-accent/30">
                <Image
                  src={result.partnerImage || "/placeholder.svg"}
                  alt={result.partnerName}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{"你的最佳拍档是"}</p>
                <p className="text-2xl font-bold text-card-foreground">{result.partnerName}</p>
              </div>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground">
              {result.partnerDescription}
            </p>
          </div>
          <div className="relative h-40 w-full">
            <Image
              src={result.partnerImage || "/placeholder.svg"}
              alt={result.partnerName}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-card via-card/30 to-transparent" />
          </div>
        </section>

        {/* Restart */}
        <div className="flex justify-center pb-8">
          <Button
            onClick={onRestart}
            variant="outline"
            size="lg"
            className="gap-2 bg-transparent"
          >
            <RotateCcw className="h-4 w-4" />
            {"重新测试"}
          </Button>
        </div>
      </div>
    </div>
  )
}
