"use client"

import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import type { Destination } from "@/lib/destinations"
import { motion } from "framer-motion"

interface DestinationCardProps {
  destination: Destination
  onSelect: (destination: Destination) => void
}

export function DestinationCard({ destination, onSelect }: DestinationCardProps) {
  return (
    <motion.div
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border/50 bg-card transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_40px_-12px_hsl(42,78%,55%,0.15)]"
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={() => onSelect(destination)}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.7 }}
        >
          <Image
            src={destination.image || "/placeholder.svg"}
            alt={destination.title}
            fill
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

        {/* Tags */}
        <motion.div
          className="absolute left-4 top-4 flex flex-wrap gap-2 z-10"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {destination.tags.map((tag, index) => (
            <motion.div
              key={tag}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
            >
              <Badge className="border-none bg-background/60 text-foreground backdrop-blur-md">
                {tag}
              </Badge>
            </motion.div>
          ))}
        </motion.div>

        {/* Hover overlay with button */}
        <div
          className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-sm z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto"
        >
          <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <Button
              onClick={(e) => {
                e.stopPropagation()
                onSelect(destination)
              }}
              className="group/btn pointer-events-auto"
            >
              Voir détails
              <motion.span
                className="ml-1 inline-block"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="h-4 w-4" />
              </motion.span>
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <motion.p
          className="text-xs font-medium uppercase tracking-[0.2em] text-primary"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {destination.era}
        </motion.p>
        <motion.h3
          className="mt-2 font-serif text-2xl font-bold text-foreground"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {destination.title}
        </motion.h3>
        <motion.p
          className="mt-2 text-sm leading-relaxed text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {destination.shortDescription}
        </motion.p>
      </div>
    </motion.div>
  )
}
