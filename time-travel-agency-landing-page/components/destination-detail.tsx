"use client"

import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Shield, Clock, Wallet, Star } from "lucide-react"
import type { Destination } from "@/lib/destinations"

interface DestinationDetailProps {
  destination: Destination | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function getRiskColor(level: string) {
  switch (level) {
    case "Faible":
      return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
    case "Modéré":
      return "bg-amber-500/20 text-amber-400 border-amber-500/30"
    case "Élevé":
      return "bg-red-500/20 text-red-400 border-red-500/30"
    default:
      return ""
  }
}

export function DestinationDetail({
  destination,
  open,
  onOpenChange,
}: DestinationDetailProps) {
  if (!destination) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-border/50 bg-card sm:max-w-2xl">
        {/* Image header */}
        <div className="relative -mx-6 -mt-6 mb-4 aspect-video overflow-hidden rounded-t-lg">
          <Image
            src={destination.image || "/placeholder.svg"}
            alt={destination.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              {destination.era}
            </p>
            <h2 className="font-serif text-3xl font-bold text-foreground">
              {destination.title}
            </h2>
          </div>
        </div>

        <DialogHeader>
          <DialogTitle className="sr-only">{destination.title}</DialogTitle>
          <DialogDescription className="sr-only">
            {destination.shortDescription}
          </DialogDescription>
        </DialogHeader>

        {/* Context */}
        <div>
          <h3 className="font-serif text-lg font-semibold text-foreground">
            {"Contexte & Ambiance"}
          </h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            {destination.context}
          </p>
        </div>

        {/* Activities */}
        <div className="mt-2">
          <h3 className="font-serif text-lg font-semibold text-foreground">
            {"À ne pas manquer"}
          </h3>
          <ul className="mt-3 space-y-3">
            {destination.activities.map((activity) => (
              <li key={activity} className="flex items-start gap-3">
                <Star className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-sm leading-relaxed text-muted-foreground">
                  {activity}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Practical info */}
        <div className="mt-2 grid grid-cols-3 gap-4">
          <div className="rounded-xl border border-border/50 bg-secondary/50 p-4 text-center">
            <Shield className="mx-auto h-5 w-5 text-muted-foreground" />
            <p className="mt-2 text-xs text-muted-foreground">Risque</p>
            <Badge className={`mt-1 ${getRiskColor(destination.riskLevel)}`}>
              {destination.riskLevel}
            </Badge>
          </div>
          <div className="rounded-xl border border-border/50 bg-secondary/50 p-4 text-center">
            <Clock className="mx-auto h-5 w-5 text-muted-foreground" />
            <p className="mt-2 text-xs text-muted-foreground">Durée</p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {destination.duration}
            </p>
          </div>
          <div className="rounded-xl border border-border/50 bg-secondary/50 p-4 text-center">
            <Wallet className="mx-auto h-5 w-5 text-muted-foreground" />
            <p className="mt-2 text-xs text-muted-foreground">Budget</p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {destination.budget}
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-4">
          <Button className="w-full text-base font-semibold" size="lg" asChild>
            <a href="#reserver">Réserver cette destination</a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
