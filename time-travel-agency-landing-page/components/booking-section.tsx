"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AnimateOnScroll } from "./animate-on-scroll"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  CalendarDays,
  Users,
  MapPin,
  Palette,
  Mountain,
  Compass,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  Building2,
  UtensilsCrossed,
} from "lucide-react"
import { destinations } from "@/lib/destinations"

const preferences = [
  { id: "art", label: "Art", icon: Palette },
  { id: "nature", label: "Nature", icon: Mountain },
  { id: "aventure", label: "Aventure", icon: Compass },
  { id: "architecture", label: "Architecture", icon: Building2 },
  { id: "gastronomie", label: "Gastronomie", icon: UtensilsCrossed },
]

export function BookingSection() {
  const [selectedPrefs, setSelectedPrefs] = useState<string[]>([])
  const [riskTolerance, setRiskTolerance] = useState<"low" | "high">("low")
  const [destination, setDestination] = useState("")
  const [date, setDate] = useState("")
  const [travelers, setTravelers] = useState("2")
  const [personalizedDescription, setPersonalizedDescription] = useState<string | null>(null)
  const [isGeneratingDescription, setIsGeneratingDescription] = useState(false)
  const [dateSuggestions, setDateSuggestions] = useState<string[]>([])

  // Écouter l'événement du quiz pour pré-remplir la destination
  useEffect(() => {
    // Vérifier les paramètres d'URL au chargement
    const urlParams = new URLSearchParams(window.location.search)
    const destinationParam = urlParams.get("destination")
    if (destinationParam) {
      setDestination(destinationParam)
    }

    // Écouter l'événement personnalisé du quiz
    const handleQuizDestination = (event: CustomEvent) => {
      const destinationId = event.detail.destinationId
      if (destinationId) {
        setDestination(destinationId)
      }
    }

    window.addEventListener("quizDestinationSelected", handleQuizDestination as EventListener)
    
    return () => {
      window.removeEventListener("quizDestinationSelected", handleQuizDestination as EventListener)
    }
  }, [])

  function togglePref(id: string) {
    setSelectedPrefs((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    )
  }

  // Générer une description personnalisée quand destination et préférences changent
  async function generatePersonalizedDescription() {
    if (!destination || selectedPrefs.length === 0) {
      setPersonalizedDescription(null)
      return
    }

    setIsGeneratingDescription(true)
    try {
      const response = await fetch("/api/generate-description", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destinationId: destination,
          interests: selectedPrefs,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setPersonalizedDescription(data.description)
      }
    } catch (error) {
      console.error("Erreur génération description:", error)
    } finally {
      setIsGeneratingDescription(false)
    }
  }

  // Auto-complétion : suggestions de dates basées sur la destination
  function getDateSuggestions() {
    if (!destination) return []
    
    const today = new Date()
    const suggestions: string[] = []
    
    // Suggérer des dates dans les 30 prochains jours
    for (let i = 7; i <= 30; i += 7) {
      const date = new Date(today)
      date.setDate(date.getDate() + i)
      suggestions.push(date.toISOString().split("T")[0])
    }
    
    return suggestions.slice(0, 3)
  }

  // Auto-complétion : suggestions de nombre de voyageurs basées sur la destination
  function getTravelerSuggestions() {
    if (!destination) return ["2"]
    
    const dest = destinations.find((d) => d.id === destination)
    if (dest?.riskLevel === "Élevé") {
      return ["2", "3", "4"] // Groupes plus petits pour les destinations risquées
    }
    return ["2", "4", "6"] // Groupes plus grands pour les destinations sûres
  }

  // Effet pour générer la description quand destination ou préférences changent
  useEffect(() => {
    if (!destination || selectedPrefs.length === 0) {
      setPersonalizedDescription(null)
      return
    }

    const timer = setTimeout(() => {
      generatePersonalizedDescription()
    }, 500) // Délai pour éviter trop de requêtes
    
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destination, selectedPrefs])

  // Effet pour générer les suggestions de dates
  useEffect(() => {
    if (destination) {
      setDateSuggestions(getDateSuggestions())
    } else {
      setDateSuggestions([])
    }
  }, [destination])

  const selectedDest = destinations.find((d) => d.id === destination)

  return (
    <section id="reserver" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <AnimateOnScroll direction="up" className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Réservation
          </p>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
            Préparez votre voyage
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Personnalisez votre expérience temporelle et réservez en toute
            simplicité.
          </p>
        </AnimateOnScroll>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <AnimateOnScroll direction="right" delay={0.2}>
            <motion.div
              className="rounded-2xl border border-border/50 bg-card/50 p-8 backdrop-blur-sm"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
            <h3 className="font-serif text-xl font-semibold text-foreground">
              Vos préférences
            </h3>

            {/* Preference toggles */}
            <div className="mt-6">
              <Label className="text-sm text-muted-foreground">
                {"Centres d'intérêt"}
              </Label>
              <div className="mt-3 flex flex-wrap gap-3">
                {preferences.map((pref) => (
                  <motion.button
                    key={pref.id}
                    type="button"
                    onClick={() => togglePref(pref.id)}
                    className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all ${
                      selectedPrefs.includes(pref.id)
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border/50 bg-secondary/50 text-muted-foreground hover:border-primary/30 hover:text-foreground"
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <pref.icon className="h-4 w-4" />
                    {pref.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Risk tolerance */}
            <div className="mt-6">
              <Label className="text-sm text-muted-foreground">
                Tolérance au risque
              </Label>
              <div className="mt-3 flex gap-3">
                <motion.button
                  type="button"
                  onClick={() => setRiskTolerance("low")}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                    riskTolerance === "low"
                      ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400"
                      : "border-border/50 bg-secondary/50 text-muted-foreground hover:border-primary/30"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ShieldCheck className="h-4 w-4" />
                  Prudent
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => setRiskTolerance("high")}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                    riskTolerance === "high"
                      ? "border-red-500/50 bg-red-500/10 text-red-400"
                      : "border-border/50 bg-secondary/50 text-muted-foreground hover:border-primary/30"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ShieldAlert className="h-4 w-4" />
                  Aventurier
                </motion.button>
              </div>
            </div>

            {/* Destination select */}
            <div className="mt-6">
              <Label htmlFor="destination" className="text-sm text-muted-foreground">
                Destination
              </Label>
              <Select 
                value={destination} 
                onValueChange={(value) => {
                  setDestination(value)
                  // Auto-suggérer des dates et voyageurs
                  setDateSuggestions(getDateSuggestions())
                  if (!date && getDateSuggestions().length > 0) {
                    setDate(getDateSuggestions()[0])
                  }
                }}
              >
                <SelectTrigger className="mt-2 border-border/50 bg-secondary/50 text-foreground">
                  <SelectValue placeholder="Choisir une époque" />
                </SelectTrigger>
                <SelectContent className="border-border bg-card text-foreground">
                  {destinations.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.title} — {d.era}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {destination && selectedPrefs.length > 0 && (
                <p className="mt-2 text-xs text-muted-foreground">
                  💡 Description personnalisée générée selon vos préférences
                </p>
              )}
            </div>

            {/* Date avec suggestions */}
            <div className="mt-6">
              <Label htmlFor="date" className="text-sm text-muted-foreground">
                Date de départ
              </Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="mt-2 border-border/50 bg-secondary/50 text-foreground"
              />
              {dateSuggestions.length > 0 && !date && (
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="text-xs text-muted-foreground">Suggestions :</span>
                  {dateSuggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setDate(suggestion)}
                      className="text-xs rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-primary transition-colors hover:bg-primary/10"
                    >
                      {new Date(suggestion).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "short",
                      })}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Travelers avec suggestions */}
            <div className="mt-6">
              <Label htmlFor="travelers" className="text-sm text-muted-foreground">
                Nombre de voyageurs
              </Label>
              <Input
                id="travelers"
                type="number"
                min={1}
                max={6}
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                className="mt-2 border-border/50 bg-secondary/50 text-foreground"
              />
              {destination && (
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="text-xs text-muted-foreground">Recommandé :</span>
                  {getTravelerSuggestions().map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setTravelers(suggestion)}
                      className={`text-xs rounded-full border px-3 py-1 transition-colors ${
                        travelers === suggestion
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border/50 bg-secondary/30 text-muted-foreground hover:border-primary/30"
                      }`}
                    >
                      {suggestion} {suggestion === "1" ? "personne" : "personnes"}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button className="mt-8 w-full text-base font-semibold" size="lg">
                Confirmer la réservation
              </Button>
            </motion.div>
            </motion.div>
          </AnimateOnScroll>

          {/* Summary */}
          <AnimateOnScroll direction="left" delay={0.4}>
            <motion.div
              className="rounded-2xl border border-primary/20 bg-card/50 p-8 backdrop-blur-sm"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
            >
            <h3 className="font-serif text-xl font-semibold text-foreground">
              Récapitulatif
            </h3>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Destination</p>
                  <p className="mt-1 font-semibold text-foreground">
                    {selectedDest
                      ? `${selectedDest.title} — ${selectedDest.era}`
                      : "Non sélectionnée"}
                  </p>
                  {selectedDest && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedDest.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="bg-secondary text-secondary-foreground"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                  
                  {/* Description personnalisée générée par IA */}
                  {isGeneratingDescription && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 p-3">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="h-4 w-4 text-primary" />
                      </motion.div>
                      <p className="text-xs text-muted-foreground">
                        Génération de votre description personnalisée...
                      </p>
                    </div>
                  )}
                  
                  {personalizedDescription && !isGeneratingDescription && (
                    <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-primary" />
                        <p className="text-xs font-semibold text-primary">
                          Description personnalisée
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-foreground whitespace-pre-line">
                        {personalizedDescription
                          .replace(/\*\*/g, "") // Supprimer **
                          .replace(/__/g, "") // Supprimer __
                          .replace(/\*/g, "") // Supprimer *
                          .replace(/#{1,6}\s/g, "") // Supprimer les titres markdown
                        }
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="h-px bg-border/50" />

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <CalendarDays className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="mt-1 font-semibold text-foreground">
                    {date || "Non définie"}
                  </p>
                </div>
              </div>

              <div className="h-px bg-border/50" />

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Voyageurs</p>
                  <p className="mt-1 font-semibold text-foreground">
                    {travelers} {Number(travelers) > 1 ? "personnes" : "personne"}
                  </p>
                </div>
              </div>

              <div className="h-px bg-border/50" />

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Profil de risque</p>
                  <p className="mt-1 font-semibold text-foreground">
                    {riskTolerance === "low" ? "Prudent" : "Aventurier"}
                  </p>
                </div>
              </div>

              {selectedDest && (
                <>
                  <div className="h-px bg-border/50" />
                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-center">
                    <p className="text-sm text-muted-foreground">Budget estimé</p>
                    <p className="mt-1 font-serif text-2xl font-bold text-primary">
                      {selectedDest.budget}
                    </p>
                  </div>
                </>
              )}
            </div>
          </motion.div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
