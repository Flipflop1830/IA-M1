"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sparkles, ArrowRight } from "lucide-react"
import { RecommendationQuiz } from "./recommendation-quiz"
import { AnimateOnScroll } from "./animate-on-scroll"
import { motion } from "framer-motion"
import type { Destination } from "@/lib/destinations"

export function QuizSection() {
  const [showQuiz, setShowQuiz] = useState(false)
  const [recommendedDestination, setRecommendedDestination] = useState<Destination | null>(null)

  function handleQuizComplete(destination: Destination) {
    setRecommendedDestination(destination)
    setShowQuiz(false)
    // Passer la destination recommandée via l'URL
    const url = new URL(window.location.href)
    url.hash = "reserver"
    url.searchParams.set("destination", destination.id)
    window.history.pushState({}, "", url.toString())
    
    // Scroll vers la section de réservation avec la destination pré-remplie
    setTimeout(() => {
      const element = document.getElementById("reserver")
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
      // Déclencher un événement personnalisé pour pré-remplir le formulaire
      window.dispatchEvent(new CustomEvent("quizDestinationSelected", { 
        detail: { destinationId: destination.id } 
      }))
    }, 500)
  }

  return (
    <>
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <AnimateOnScroll direction="up" className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center justify-center rounded-full bg-primary/10 px-4 py-2">
              <Sparkles className="mr-2 h-4 w-4 text-primary" />
              <p className="text-sm font-medium text-primary">
                Nouveau : Quiz de Recommandation
              </p>
            </div>
            <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
              Trouvez votre destination idéale
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Répondez à 4 questions simples et découvrez quelle époque correspond le mieux à vos préférences. Notre IA analysera vos réponses pour vous proposer une destination personnalisée.
            </p>
            <motion.div
              className="mt-8"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                onClick={() => setShowQuiz(true)}
                className="text-base font-semibold px-8"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Commencer le quiz
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
            <p className="mt-4 text-sm text-muted-foreground">
              ⚡ Résultat instantané • 🎯 Recommandation personnalisée • 🚀 100% gratuit
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {showQuiz && (
        <RecommendationQuiz
          onClose={() => setShowQuiz(false)}
          onComplete={handleQuizComplete}
        />
      )}
    </>
  )
}
