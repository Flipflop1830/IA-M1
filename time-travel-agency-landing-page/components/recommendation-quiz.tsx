"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { X, Sparkles, ArrowRight } from "lucide-react"
import { destinations, type Destination } from "@/lib/destinations"

interface QuizAnswer {
  question: number
  answer: string
}

const quizQuestions = [
  {
    id: 1,
    question: "Quel type d'expérience recherchez-vous ?",
    options: [
      { value: "culture", label: "Culturelle et artistique", icon: "🎨" },
      { value: "adventure", label: "Aventure et nature", icon: "🌿" },
      { value: "elegance", label: "Élégance et raffinement", icon: "✨" },
    ],
  },
  {
    id: 2,
    question: "Votre période préférée ?",
    options: [
      { value: "modern", label: "Histoire moderne (XIXe-XXe siècle)", icon: "🏛️" },
      { value: "ancient", label: "Temps anciens et origines", icon: "🦖" },
      { value: "renaissance", label: "Renaissance et classicisme", icon: "🎭" },
    ],
  },
  {
    id: 3,
    question: "Vous préférez :",
    options: [
      { value: "urban", label: "L'effervescence urbaine", icon: "🏙️" },
      { value: "wild", label: "La nature sauvage", icon: "🌲" },
      { value: "art", label: "L'art et l'architecture", icon: "🏛️" },
    ],
  },
  {
    id: 4,
    question: "Votre activité idéale :",
    options: [
      { value: "monuments", label: "Visiter des monuments", icon: "🗼" },
      { value: "wildlife", label: "Observer la faune", icon: "🔍" },
      { value: "museums", label: "Explorer des musées", icon: "🖼️" },
    ],
  },
]

function calculateRecommendation(answers: QuizAnswer[]): Destination {
  const scores: Record<string, number> = {
    "paris-1889": 0,
    "florence-1504": 0,
    "cretaceous": 0,
  }

  answers.forEach((answer) => {
    switch (answer.answer) {
      case "culture":
      case "renaissance":
      case "art":
      case "museums":
        scores["florence-1504"] += 2
        scores["paris-1889"] += 1
        break
      case "adventure":
      case "ancient":
      case "wild":
      case "wildlife":
        scores["cretaceous"] += 3
        break
      case "elegance":
      case "modern":
      case "urban":
      case "monuments":
        scores["paris-1889"] += 2
        scores["florence-1504"] += 1
        break
    }
  })

  // Trouver la destination avec le score le plus élevé
  const recommendedId = Object.entries(scores).reduce((a, b) =>
    scores[a[0]] > scores[b[0]] ? a : b
  )[0]

  return destinations.find((d) => d.id === recommendedId) || destinations[0]
}

function generatePersonalizedExplanation(
  destination: Destination,
  answers: QuizAnswer[]
): string {
  const reasons: string[] = []

  if (destination.id === "florence-1504") {
    reasons.push("Votre intérêt pour l'art et la culture")
    if (answers.some((a) => a.answer === "renaissance")) {
      reasons.push("Votre passion pour la Renaissance")
    }
    if (answers.some((a) => a.answer === "museums")) {
      reasons.push("Votre désir d'explorer les musées")
    }
  } else if (destination.id === "paris-1889") {
    reasons.push("Votre goût pour l'élégance et le raffinement")
    if (answers.some((a) => a.answer === "modern")) {
      reasons.push("Votre intérêt pour l'histoire moderne")
    }
    if (answers.some((a) => a.answer === "urban")) {
      reasons.push("Votre amour pour l'effervescence urbaine")
    }
  } else if (destination.id === "cretaceous") {
    reasons.push("Votre esprit d'aventure")
    if (answers.some((a) => a.answer === "wild")) {
      reasons.push("Votre passion pour la nature sauvage")
    }
    if (answers.some((a) => a.answer === "wildlife")) {
      reasons.push("Votre désir d'observer la faune")
    }
  }

  return `Basé sur vos réponses, nous vous recommandons ${destination.title} ! Cette destination correspond parfaitement à ${reasons.join(", ")}. ${destination.context}`
}

interface RecommendationQuizProps {
  onClose?: () => void
  onComplete?: (destination: Destination) => void
}

export function RecommendationQuiz({ onClose, onComplete }: RecommendationQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswer[]>([])
  const [recommendation, setRecommendation] = useState<Destination | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  function handleAnswer(answer: string) {
    const newAnswers = [
      ...answers,
      { question: currentQuestion + 1, answer },
    ]

    setAnswers(newAnswers)

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Dernière question, calculer la recommandation
      setIsGenerating(true)
      setTimeout(() => {
        const recommended = calculateRecommendation(newAnswers)
        setRecommendation(recommended)
        setIsGenerating(false)
        // Ne pas appeler onComplete automatiquement - attendre que l'utilisateur clique sur "Réserver"
      }, 1500) // Augmenter le délai pour mieux voir l'animation
    }
  }

  function handleRestart() {
    setCurrentQuestion(0)
    setAnswers([])
    setRecommendation(null)
  }

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative w-full max-w-2xl rounded-2xl border border-primary/20 bg-card shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-primary/20 bg-gradient-to-r from-primary/10 to-primary/5 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-foreground">
                Quiz de Recommandation
              </h2>
              <p className="text-xs text-muted-foreground">
                Trouvez votre destination idéale
              </p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-secondary">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="generating"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10"
                >
                  <Sparkles className="h-8 w-8 text-primary" />
                </motion.div>
                <p className="text-lg font-semibold text-foreground">
                  Analyse de vos préférences...
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Génération de votre recommandation personnalisée
                </p>
              </motion.div>
            ) : recommendation ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h3 className="font-serif text-2xl font-bold text-foreground">
                    Votre destination recommandée
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    {recommendation.title} — {recommendation.era}
                  </p>
                </div>

                <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
                  <p className="leading-relaxed text-foreground">
                    {generatePersonalizedExplanation(recommendation, answers)}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg border border-border/50 bg-secondary/50 p-4 text-center">
                    <p className="text-xs text-muted-foreground">Durée</p>
                    <p className="mt-1 font-semibold text-foreground">
                      {recommendation.duration}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/50 p-4 text-center">
                    <p className="text-xs text-muted-foreground">Risque</p>
                    <p className="mt-1 font-semibold text-foreground">
                      {recommendation.riskLevel}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/50 p-4 text-center">
                    <p className="text-xs text-muted-foreground">Budget</p>
                    <p className="mt-1 font-semibold text-primary">
                      {recommendation.budget}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={handleRestart}
                    variant="outline"
                    className="flex-1"
                  >
                    Recommencer
                  </Button>
                  <Button
                    onClick={() => {
                      // Appeler onComplete seulement quand l'utilisateur clique sur "Réserver"
                      if (onComplete && recommendation) {
                        onComplete(recommendation)
                      }
                      // Fermer le quiz après un court délai pour permettre la transition
                      setTimeout(() => {
                        if (onClose) onClose()
                      }, 300)
                    }}
                    className="flex-1"
                  >
                    Réserver cette destination
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={`question-${currentQuestion}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <p className="text-sm text-muted-foreground">
                    Question {currentQuestion + 1} sur {quizQuestions.length}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-foreground">
                    {quizQuestions[currentQuestion].question}
                  </h3>
                </div>

                <div className="grid gap-3">
                  {quizQuestions[currentQuestion].options.map((option) => (
                    <motion.button
                      key={option.value}
                      onClick={() => handleAnswer(option.value)}
                      className="group flex items-center gap-4 rounded-xl border border-border/50 bg-secondary/30 p-4 text-left transition-all hover:border-primary/50 hover:bg-primary/5"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="text-2xl">{option.icon}</span>
                      <span className="flex-1 font-medium text-foreground">
                        {option.label}
                      </span>
                      <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}
