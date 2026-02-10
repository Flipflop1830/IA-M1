import { destinations } from "./destinations"

export interface ChatbotResponse {
  response: string
  suggestions?: string[]
}

// Système de réponses intelligentes basé sur des patterns
export function getChatbotResponse(userMessage: string): ChatbotResponse {
  const message = userMessage.toLowerCase().trim()

  // Questions sur les destinations
  if (
    message.includes("paris") ||
    message.includes("1889") ||
    message.includes("belle époque") ||
    message.includes("tour eiffel")
  ) {
    const dest = destinations.find((d) => d.id === "paris-1889")
    return {
      response: `Paris 1889 est une destination exceptionnelle ! ${dest?.context}\n\nDurée : ${dest?.duration}\nNiveau de risque : ${dest?.riskLevel}\nBudget : ${dest?.budget}\n\nActivités incluses :\n${dest?.activities.map((a) => `• ${a}`).join("\n")}\n\nSouhaitez-vous réserver cette destination ?`,
      suggestions: ["Quels sont les prix ?", "Comment réserver ?", "Autres destinations ?"],
    }
  }

  if (
    message.includes("florence") ||
    message.includes("1504") ||
    message.includes("renaissance") ||
    message.includes("michel-ange") ||
    message.includes("david")
  ) {
    const dest = destinations.find((d) => d.id === "florence-1504")
    return {
      response: `Florence 1504 vous transporte au cœur de la Renaissance ! ${dest?.context}\n\nDurée : ${dest?.duration}\nNiveau de risque : ${dest?.riskLevel}\nBudget : ${dest?.budget}\n\nExpériences uniques :\n${dest?.activities.map((a) => `• ${a}`).join("\n")}\n\nParfait pour les amateurs d'art et de culture !`,
      suggestions: ["Quels sont les prix ?", "Comment réserver ?", "Autres destinations ?"],
    }
  }

  if (
    message.includes("crétacé") ||
    message.includes("dinosaure") ||
    message.includes("préhistorique") ||
    message.includes("tyrannosaure") ||
    message.includes("tricératops")
  ) {
    const dest = destinations.find((d) => d.id === "cretaceous")
    return {
      response: `Le Crétacé est notre destination la plus aventureuse ! ${dest?.context}\n\nDurée : ${dest?.duration}\nNiveau de risque : ${dest?.riskLevel}\nBudget : ${dest?.budget}\n\nAventures incluses :\n${dest?.activities.map((a) => `• ${a}`).join("\n")}\n\n⚠️ Cette destination nécessite une tolérance au risque élevée, mais nos protocoles de sécurité sont infaillibles !`,
      suggestions: ["Quels sont les prix ?", "Comment réserver ?", "Autres destinations ?"],
    }
  }

  // Questions sur les prix
  if (
    message.includes("prix") ||
    message.includes("coût") ||
    message.includes("tarif") ||
    message.includes("combien") ||
    message.includes("budget")
  ) {
    return {
      response: `Voici nos tarifs pour les différentes destinations :\n\n🏛️ **Paris 1889** : À partir de 12 500 € (3 jours)\n🎨 **Florence 1504** : À partir de 18 000 € (4 jours)\n🦖 **Crétacé** : À partir de 45 000 € (5 jours)\n\nLes prix incluent :\n• Transport temporel sécurisé\n• Hébergement de luxe adapté à l'époque\n• Guide historien certifié\n• Toutes les activités mentionnées\n• Assurance temporelle complète\n• Équipement de sécurité\n\nDes forfaits personnalisés sont disponibles sur demande !`,
      suggestions: ["Comment réserver ?", "Quelles sont les destinations ?", "FAQ"],
    }
  }

  // Conseils pour choisir une époque
  if (
    message.includes("choisir") ||
    message.includes("conseil") ||
    message.includes("recommand") ||
    message.includes("quelle") ||
    message.includes("premier voyage")
  ) {
    return {
      response: `Excellente question ! Voici mes conseils pour choisir votre destination :\n\n🎯 **Pour un premier voyage** : Je recommande Paris 1889. Le risque est faible et l'expérience est accessible.\n\n🎨 **Pour les amateurs d'art** : Florence 1504 est incontournable. Vous serez au cœur de la Renaissance.\n\n🦖 **Pour les aventuriers** : Le Crétacé offre une expérience unique, mais nécessite une tolérance au risque élevée.\n\n💡 **Questions à vous poser** :\n• Quel est votre niveau de confort avec le risque ?\n• Quels sont vos centres d'intérêt (art, culture, aventure) ?\n• Combien de temps souhaitez-vous voyager ?\n\nDites-moi vos préférences et je vous guiderai !`,
      suggestions: ["Je préfère l'art", "Je veux de l'aventure", "Quels sont les prix ?"],
    }
  }

  // FAQ
  if (
    message.includes("sécurité") ||
    message.includes("sûr") ||
    message.includes("risque") ||
    message.includes("danger")
  ) {
    return {
      response: `La sécurité est notre priorité absolue ! 🔒\n\n**Nos garanties** :\n• Protocoles temporels de dernière génération\n• Boucliers temporels individuels pour chaque voyageur\n• Ancrage temporel personnel (garantit votre retour)\n• Guides historiens certifiés et formés\n• Équipement de sécurité adapté à chaque époque\n• Assurance temporelle complète\n• Zéro paradoxe garanti\n\n**Niveaux de risque** :\n• Faible (Paris 1889) : Aucun danger, expérience accessible\n• Modéré (Florence 1504) : Précautions standards\n• Élevé (Crétacé) : Protocoles renforcés, équipement spécialisé\n\nNous n'avons jamais eu d'incident en 15 ans d'activité !`,
      suggestions: ["Comment ça marche ?", "Quelles sont les destinations ?", "FAQ"],
    }
  }

  if (
    message.includes("comment") ||
    message.includes("fonctionne") ||
    message.includes("marche") ||
    message.includes("processus")
  ) {
    return {
      response: `Voici comment fonctionne un voyage temporel avec nous :\n\n1️⃣ **Réservation** : Choisissez votre destination et remplissez le formulaire\n2️⃣ **Briefing** : Séance d'information avec nos experts (obligatoire)\n3️⃣ **Préparation** : Équipement et formation aux protocoles de sécurité\n4️⃣ **Voyage** : Transport temporel sécurisé vers votre destination\n5️⃣ **Expérience** : Découvrez l'époque avec votre guide expert\n6️⃣ **Retour** : Retour garanti grâce à votre ancrage temporel\n\n**Durée totale** : 3 à 5 jours selon la destination\n**Temps réel** : Seulement quelques heures dans notre dimension\n\nC'est simple, sécurisé et inoubliable !`,
      suggestions: ["Comment réserver ?", "Quels sont les prix ?", "FAQ"],
    }
  }

  if (
    message.includes("réserver") ||
    message.includes("reservation") ||
    message.includes("commander") ||
    message.includes("acheter")
  ) {
    return {
      response: `Pour réserver votre voyage temporel :\n\n1. Remplissez le formulaire de réservation dans la section "Réserver" de notre site\n2. Choisissez votre destination, date et nombre de voyageurs\n3. Sélectionnez vos préférences (art, nature, aventure)\n4. Confirmez votre réservation\n\n**Après réservation** :\n• Vous recevrez une confirmation par email\n• Un conseiller vous contactera sous 24h\n• Briefing obligatoire 48h avant le départ\n\n💳 **Paiement** : Virement bancaire, carte de crédit ou cryptomonnaie acceptés\n\nBesoin d'aide pour remplir le formulaire ?`,
      suggestions: ["Quels sont les prix ?", "Quelles sont les destinations ?", "FAQ"],
    }
  }

  // Questions générales sur les destinations
  if (
    message.includes("destination") ||
    message.includes("voyage") ||
    message.includes("époque") ||
    message.includes("disponible")
  ) {
    return {
      response: `Nous proposons actuellement 3 destinations exceptionnelles :\n\n🏛️ **Paris 1889 - Belle Époque**\nRisque : Faible | Durée : 3 jours | À partir de 12 500 €\n\n🎨 **Florence 1504 - Renaissance**\nRisque : Modéré | Durée : 4 jours | À partir de 18 000 €\n\n🦖 **Crétacé - -65 millions d'années**\nRisque : Élevé | Durée : 5 jours | À partir de 45 000 €\n\nChaque destination offre une expérience unique avec des activités exclusives. Laquelle vous intéresse ?`,
      suggestions: ["Paris 1889", "Florence 1504", "Crétacé", "Quels sont les prix ?"],
    }
  }

  // Salutations
  if (
    message.includes("bonjour") ||
    message.includes("salut") ||
    message.includes("hello") ||
    message.includes("bonsoir")
  ) {
    return {
      response: `Bonjour ! 👋 Je suis votre Assistant Temporel chez TimeTravel Agency.\n\nJe peux vous aider à :\n• Découvrir nos destinations\n• Répondre à vos questions sur les prix\n• Vous conseiller pour choisir une époque\n• Répondre à vos questions sur la sécurité\n\nComment puis-je vous aider aujourd'hui ?`,
      suggestions: ["Quelles sont les destinations ?", "Quels sont les prix ?", "Comment réserver ?"],
    }
  }

  // Réponse par défaut intelligente
  return {
    response: `Je comprends votre question. Laissez-moi vous aider ! 😊\n\nJe peux vous renseigner sur :\n• Nos 3 destinations (Paris 1889, Florence 1504, Crétacé)\n• Les tarifs et forfaits\n• Les conseils pour choisir votre époque\n• La sécurité et les protocoles\n• Le processus de réservation\n\nPouvez-vous reformuler votre question ou choisir un sujet ci-dessus ?`,
    suggestions: ["Quelles sont les destinations ?", "Quels sont les prix ?", "Comment réserver ?", "FAQ"],
  }
}
