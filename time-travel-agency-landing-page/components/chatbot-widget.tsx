"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"
import { getChatbotResponse } from "@/lib/chatbot"
import { motion, AnimatePresence } from "framer-motion"

interface Message {
  id: number
  role: "bot" | "user"
  content: string
  suggestions?: string[]
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: "bot",
    content:
      "Bonjour ! 👋 Je suis votre Assistant Temporel chez TimeTravel Agency.\n\nJe peux vous aider à découvrir nos destinations, répondre à vos questions sur les prix, vous conseiller pour choisir une époque, et bien plus encore !\n\nComment puis-je vous aider aujourd'hui ?",
    suggestions: ["Quelles sont les destinations ?", "Quels sont les prix ?", "Comment réserver ?"],
  },
]

export function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open])

  async function handleSend(message?: string) {
    const messageToSend = message || input.trim()
    if (!messageToSend) return

    const userMsg: Message = {
      id: Date.now(),
      role: "user",
      content: messageToSend,
    }
    setMessages((prev) => [...prev, userMsg])
    if (!message) setInput("")
    setIsTyping(true)

    try {
      // Préparer l'historique de conversation pour l'IA
      const conversationHistory = [
        ...messages.map((m) => ({
          role: m.role === "bot" ? "assistant" : "user",
          content: m.content,
        })),
        { role: "user", content: messageToSend },
      ]

      // Appel à l'API pour obtenir une réponse de l'IA
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: messageToSend,
          history: conversationHistory.slice(-6), // Garder seulement les 6 derniers messages
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: "Erreur inconnue" }))
        console.error("❌ Erreur API:", response.status, errorData)
        throw new Error(`Erreur API: ${response.status}`)
      }

      const data = await response.json()
      console.log("✅ Réponse API reçue:", data.response?.substring(0, 50) + "...")
      
      const botMsg: Message = {
        id: Date.now() + 1,
        role: "bot",
        content: data.response,
        suggestions: data.suggestions,
      }
      setMessages((prev) => [...prev, botMsg])
    } catch (error) {
      console.error("❌ Erreur lors de l'appel à l'API:", error)
      // Fallback vers le système local en cas d'erreur
      const response = getChatbotResponse(messageToSend)
      const botMsg: Message = {
        id: Date.now() + 1,
        role: "bot",
        content: response.response,
        suggestions: response.suggestions,
      }
      setMessages((prev) => [...prev, botMsg])
    } finally {
      setIsTyping(false)
    }
  }

  function handleSuggestionClick(suggestion: string) {
    handleSend(suggestion)
  }

  return (
    <div id="chat" className="fixed bottom-6 right-6 z-50">
      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="mb-4 flex h-[600px] w-[400px] flex-col overflow-hidden rounded-2xl border border-primary/20 bg-card/95 backdrop-blur-xl shadow-2xl shadow-primary/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-primary/20 bg-gradient-to-r from-primary/10 to-primary/5 px-4 py-3">
              <div className="flex items-center gap-3">
                <motion.div
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 ring-2 ring-primary/30"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Bot className="h-5 w-5 text-primary" />
                </motion.div>
                <div>
                  <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                    Assistant Temporel
                    <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  </p>
                  <p className="text-xs text-muted-foreground">En ligne • Réponse instantanée</p>
                </div>
              </div>
              <motion.button
                type="button"
                onClick={() => setOpen(false)}
                className="group relative flex h-8 w-8 items-center justify-center rounded-full bg-transparent text-muted-foreground transition-all duration-200 hover:bg-primary/10 hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-card"
                aria-label="Fermer le chat"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.15 }}
              >
                <X className="h-4 w-4 transition-all duration-200 group-hover:stroke-[2.5]" />
              </motion.button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent"
            >
              {messages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      msg.role === "bot"
                        ? "bg-primary/20 text-primary ring-2 ring-primary/20"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {msg.role === "bot" ? (
                      <Bot className="h-4 w-4" />
                    ) : (
                      <User className="h-4 w-4" />
                    )}
                  </div>
                  <div className="flex flex-col gap-2 max-w-[80%]">
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === "bot"
                          ? "rounded-tl-sm bg-secondary/80 text-foreground border border-border/50"
                          : "rounded-tr-sm bg-primary text-primary-foreground"
                      }`}
                    >
                      {msg.content}
                    </div>
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {msg.suggestions.map((suggestion, idx) => (
                          <motion.button
                            key={idx}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            {suggestion}
                          </motion.button>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  className="flex gap-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary ring-2 ring-primary/20">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="flex items-center gap-1 px-4 py-2.5 rounded-2xl rounded-tl-sm bg-secondary/80 border border-border/50">
                    <motion.div
                      className="h-2 w-2 rounded-full bg-primary"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                    />
                    <motion.div
                      className="h-2 w-2 rounded-full bg-primary"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.div
                      className="h-2 w-2 rounded-full bg-primary"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                    />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-primary/20 bg-secondary/30 p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSend()
                }}
                className="flex gap-2"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Posez-moi vos questions sur les voyages temporels..."
                  className="flex-1 border-border/50 bg-background/50 text-foreground placeholder:text-muted-foreground focus:border-primary/50"
                />
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!input.trim() || isTyping}
                    className="bg-primary hover:bg-primary/90"
                  >
                    <Send className="h-4 w-4" />
                    <span className="sr-only">Envoyer</span>
                  </Button>
                </motion.div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.div
        initial={false}
        animate={{ scale: open ? 0.9 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <motion.button
          onClick={() => setOpen(!open)}
          className="h-16 w-16 rounded-full bg-primary shadow-lg shadow-primary/30 flex items-center justify-center text-primary-foreground transition-all hover:shadow-xl hover:shadow-primary/40"
          aria-label={open ? "Fermer le chat" : "Ouvrir le chat"}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          animate={{
            boxShadow: open
              ? "0 0 0 0 rgba(251, 191, 36, 0.4)"
              : [
                  "0 0 0 0 rgba(251, 191, 36, 0.4)",
                  "0 0 0 8px rgba(251, 191, 36, 0)",
                  "0 0 0 0 rgba(251, 191, 36, 0)",
                ],
          }}
          transition={{
            boxShadow: {
              duration: 2,
              repeat: open ? 0 : Infinity,
              repeatDelay: 1,
            },
          }}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-6 w-6" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <MessageCircle className="h-6 w-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>
    </div>
  )
}
