"use client"

import { useState } from "react"
import { destinations } from "@/lib/destinations"
import type { Destination } from "@/lib/destinations"
import { DestinationCard } from "@/components/destination-card"
import { DestinationDetail } from "@/components/destination-detail"
import { AnimateOnScroll } from "./animate-on-scroll"

export function DestinationsSection() {
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  function handleSelect(destination: Destination) {
    setSelectedDestination(destination)
    setDialogOpen(true)
  }

  return (
    <section id="destinations" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <AnimateOnScroll direction="up" className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Nos destinations
          </p>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
            Explorez les époques
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Trois destinations exclusives, soigneusement sélectionnées pour
            leur richesse historique et leur beauté intemporelle.
          </p>
        </AnimateOnScroll>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest, index) => (
            <AnimateOnScroll
              key={dest.id}
              direction="up"
              delay={index * 0.15}
            >
              <DestinationCard
                destination={dest}
                onSelect={handleSelect}
              />
            </AnimateOnScroll>
          ))}
        </div>
      </div>

      <DestinationDetail
        destination={selectedDestination}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </section>
  )
}
