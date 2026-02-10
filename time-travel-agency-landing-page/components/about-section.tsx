"use client"

import { Shield, Gem, Compass } from "lucide-react"
import { AnimateOnScroll } from "./animate-on-scroll"
import { motion } from "framer-motion"

const features = [
  {
    icon: Gem,
    title: "Luxe absolu",
    description:
      "Chaque voyage est une immersion sur mesure dans les plus belles époques de l'humanité, avec un confort digne des plus grands palaces.",
  },
  {
    icon: Shield,
    title: "Sécurité maximale",
    description:
      "Nos protocoles temporels de dernière génération garantissent un retour en toute sécurité. Zéro paradoxe, zéro risque.",
  },
  {
    icon: Compass,
    title: "Guides experts",
    description:
      "Nos historiens certifiés vous accompagnent à chaque étape pour une expérience authentique et enrichissante.",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <AnimateOnScroll direction="up" className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Qui sommes-nous
          </p>
          <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
            {"L'excellence du voyage temporel"}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            TimeTravel Agency est le pionnier du tourisme temporel de luxe.
            Nous repoussons les frontières du possible pour vous offrir des
            expériences que nul autre ne peut proposer.
          </p>
        </AnimateOnScroll>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <AnimateOnScroll
              key={feature.title}
              direction="up"
              delay={index * 0.2}
            >
              <motion.div
                className="group rounded-2xl border border-border/50 bg-card/50 p-8 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-card"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon className="h-6 w-6" />
                </motion.div>
                <h3 className="mt-6 font-serif text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
