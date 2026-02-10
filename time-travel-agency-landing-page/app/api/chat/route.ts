import { NextRequest, NextResponse } from "next/server"
import { destinations } from "@/lib/destinations"

// Système de prompt avec contexte pour l'IA
function buildSystemPrompt() {
  const destinationsInfo = destinations
    .map(
      (d) =>
        `- ${d.title} (${d.era}) : ${d.shortDescription}\n  Prix : ${d.budget} | Durée : ${d.duration} | Risque : ${d.riskLevel}\n  Activités : ${d.activities.join(", ")}`
    )
    .join("\n")

  return `Tu es un assistant virtuel pour TimeTravel Agency, une agence de voyage temporel de luxe. Tu es amical, professionnel et enthousiaste.

INFORMATIONS SUR LES DESTINATIONS :
${destinationsInfo}

INFORMATIONS IMPORTANTES :
- Paris 1889 : 12 500 € pour 3 jours, risque faible, parfait pour débutants
- Florence 1504 : 18 000 € pour 4 jours, risque modéré, idéal pour amateurs d'art
- Crétacé : 45 000 € pour 5 jours, risque élevé, pour aventuriers

RÈGLES :
- Réponds toujours en français
- Sois concis mais informatif
- Utilise des emojis avec modération
- Si tu ne connais pas quelque chose, redirige vers les informations disponibles
- Encourage la réservation de manière naturelle
- Mentionne toujours la sécurité et les protocoles si on pose des questions sur les risques`
}

// Fonction pour obtenir une réponse de l'IA via Groq (gratuit et rapide)
async function getAIResponse(userMessage: string, conversationHistory: Array<{role: string, content: string}>) {
  try {
    // Utilisation de Groq API (gratuit et très rapide)
    // Obtenez votre clé API gratuite sur https://console.groq.com/
    const apiKey = process.env.GROQ_API_KEY
    
    console.log("🔑 Clé API présente:", apiKey ? "Oui" : "Non")
    
    if (!apiKey || apiKey === "your_groq_api_key_here") {
      console.log("⚠️ Pas de clé API Groq configurée")
      return null
    }

    const systemPrompt = buildSystemPrompt()
    
    // Construction des messages pour l'API Groq
    const messages = [
      { role: "system", content: systemPrompt },
      ...conversationHistory.slice(-6).map(msg => ({
        role: msg.role === "assistant" ? "assistant" : "user",
        content: msg.content
      })),
      { role: "user", content: userMessage }
    ]

    console.log("📤 Envoi de la requête à Groq API...")

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant", // Modèle gratuit et rapide de Groq
        // Alternatives: "llama-3.3-70b-versatile", "mixtral-8x7b-32768"
        messages: messages,
        temperature: 0.7,
        max_tokens: 300,
        top_p: 0.9,
      }),
    })

    console.log("📥 Statut de la réponse:", response.status, response.statusText)

    if (!response.ok) {
      const errorText = await response.text()
      console.error("❌ Erreur API Groq:", response.status, errorText)
      throw new Error(`API Groq error: ${response.status} - ${errorText}`)
    }

    const data = await response.json()
    console.log("✅ Réponse reçue de Groq")
    const aiResponse = data.choices?.[0]?.message?.content?.trim()

    return aiResponse || null
  } catch (error) {
    console.error("❌ Erreur API Groq:", error)
    
    // Essayer Hugging Face en fallback
    try {
      const systemPrompt = buildSystemPrompt()
      const prompt = `${systemPrompt}\n\nConversation:\n${conversationHistory.slice(-4).map(m => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`).join("\n")}\n\nUser: ${userMessage}\n\nAssistant:`
      
      const hfResponse = await fetch(
        "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: prompt,
            parameters: {
              max_new_tokens: 200,
              temperature: 0.7,
              return_full_text: false,
            },
          }),
        }
      )

      if (hfResponse.ok) {
        const hfData = await hfResponse.json()
        if (Array.isArray(hfData) && hfData[0]?.generated_text) {
          return hfData[0].generated_text.trim().replace(/^Assistant:\s*/i, "")
        }
      }
    } catch (hfError) {
      console.error("Erreur Hugging Face fallback:", hfError)
    }
    
    return null
  }
}

// Fallback intelligent si l'API n'est pas disponible
function getFallbackResponse(userMessage: string): string {
  const message = userMessage.toLowerCase().trim()

  if (message.includes("paris") || message.includes("1889") || message.includes("belle époque")) {
    const dest = destinations.find((d) => d.id === "paris-1889")
    return `Paris 1889 est une destination exceptionnelle ! ${dest?.context}\n\nDurée : ${dest?.duration}\nNiveau de risque : ${dest?.riskLevel}\nBudget : ${dest?.budget}\n\nActivités incluses :\n${dest?.activities.map((a) => `• ${a}`).join("\n")}`
  }

  if (message.includes("florence") || message.includes("1504") || message.includes("renaissance")) {
    const dest = destinations.find((d) => d.id === "florence-1504")
    return `Florence 1504 vous transporte au cœur de la Renaissance ! ${dest?.context}\n\nDurée : ${dest?.duration}\nNiveau de risque : ${dest?.riskLevel}\nBudget : ${dest?.budget}`
  }

  if (message.includes("crétacé") || message.includes("dinosaure") || message.includes("préhistorique")) {
    const dest = destinations.find((d) => d.id === "cretaceous")
    return `Le Crétacé est notre destination la plus aventureuse ! ${dest?.context}\n\nDurée : ${dest?.duration}\nNiveau de risque : ${dest?.riskLevel}\nBudget : ${dest?.budget}`
  }

  if (message.includes("prix") || message.includes("coût") || message.includes("tarif") || message.includes("combien")) {
    return `Voici nos tarifs :\n\n🏛️ Paris 1889 : À partir de 12 500 € (3 jours)\n🎨 Florence 1504 : À partir de 18 000 € (4 jours)\n🦖 Crétacé : À partir de 45 000 € (5 jours)\n\nLes prix incluent transport, hébergement, guide et activités.`
  }

  if (message.includes("sécurité") || message.includes("sûr") || message.includes("risque")) {
    return `La sécurité est notre priorité ! Nous utilisons des protocoles temporels de dernière génération, des boucliers temporels individuels et des ancrages temporels personnels. Zéro incident en 15 ans d'activité !`
  }

  return `Je comprends votre question. Je peux vous renseigner sur nos destinations (Paris 1889, Florence 1504, Crétacé), les tarifs, la sécurité et le processus de réservation. Que souhaitez-vous savoir ?`
}

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json()

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message requis" },
        { status: 400 }
      )
    }

    console.log("💬 Message reçu:", message.substring(0, 50) + "...")

    // Essayer d'obtenir une réponse de l'IA
    const aiResponse = await getAIResponse(message, history || [])

    console.log("🤖 Réponse IA:", aiResponse ? "Reçue" : "Fallback utilisé")

    // Si l'IA ne répond pas, utiliser le fallback
    const response = aiResponse || getFallbackResponse(message)

    // Générer des suggestions basées sur le contexte
    const suggestions = []
    const lowerMessage = message.toLowerCase()
    
    if (lowerMessage.includes("destination") || lowerMessage.includes("voyage")) {
      suggestions.push("Quels sont les prix ?", "Comment réserver ?", "FAQ")
    } else if (lowerMessage.includes("prix") || lowerMessage.includes("coût")) {
      suggestions.push("Quelles sont les destinations ?", "Comment réserver ?", "FAQ")
    } else {
      suggestions.push("Quelles sont les destinations ?", "Quels sont les prix ?", "Comment réserver ?")
    }

    return NextResponse.json({
      response,
      suggestions,
    })
  } catch (error) {
    console.error("Erreur dans l'API chat:", error)
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    )
  }
}
