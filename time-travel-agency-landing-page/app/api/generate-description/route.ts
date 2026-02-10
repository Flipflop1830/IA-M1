import { NextRequest, NextResponse } from "next/server"
import { destinations } from "@/lib/destinations"

async function generateAIDescription(
  destinationId: string,
  interests: string[]
): Promise<string | null> {
  try {
    const destination = destinations.find((d) => d.id === destinationId)
    if (!destination) return null

    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey || apiKey === "your_groq_api_key_here") {
      return null
    }

    const prompt = `Tu es un expert en voyages temporels pour TimeTravel Agency. 

Destination : ${destination.title} (${destination.era})
Description actuelle : ${destination.context}
Activités disponibles : ${destination.activities.join(", ")}

L'utilisateur s'intéresse particulièrement à : ${interests.join(", ")}

Génère une description personnalisée et enthousiaste de cette destination en mettant en avant les aspects qui correspondent aux intérêts de l'utilisateur. Sois concis (150-200 mots), engageant et utilise des détails spécifiques. Réponds en français.`

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.8,
        max_tokens: 300,
      }),
    })

    if (!response.ok) {
      return null
    }

    const data = await response.json()
    let description = data.choices?.[0]?.message?.content?.trim() || null
    
    // Nettoyer le markdown (**, __, etc.)
    if (description) {
      description = description
        .replace(/\*\*/g, "") // Supprimer **
        .replace(/__/g, "") // Supprimer __
        .replace(/\*/g, "") // Supprimer *
        .replace(/#{1,6}\s/g, "") // Supprimer les titres markdown
        .trim()
    }
    
    return description
  } catch (error) {
    console.error("Erreur génération description:", error)
    return null
  }
}

function generateFallbackDescription(
  destinationId: string,
  interests: string[]
): string {
  const destination = destinations.find((d) => d.id === destinationId)
  if (!destination) return destination?.context || ""

  let description = destination.context

  // Personnaliser selon les intérêts
  if (interests.includes("art")) {
    description += ` Cette destination est particulièrement adaptée aux amateurs d'art avec ses nombreux chefs-d'œuvre et son patrimoine artistique exceptionnel.`
  }
  if (interests.includes("nature")) {
    description += ` Les amoureux de la nature seront comblés par les paysages époustouflants et la biodiversité unique de cette époque.`
  }
  if (interests.includes("architecture")) {
    description += ` L'architecture de cette période est remarquable et témoigne du génie créatif de l'époque.`
  }
  if (interests.includes("gastronomie")) {
    description += ` La gastronomie locale offre une expérience culinaire authentique et raffinée.`
  }

  return description
}

export async function POST(request: NextRequest) {
  try {
    const { destinationId, interests } = await request.json()

    if (!destinationId || !Array.isArray(interests)) {
      return NextResponse.json({ error: "Paramètres invalides" }, { status: 400 })
    }

    const aiDescription = await generateAIDescription(destinationId, interests)
    const description = aiDescription || generateFallbackDescription(destinationId, interests)

    return NextResponse.json({ description })
  } catch (error) {
    console.error("Erreur API:", error)
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 })
  }
}
