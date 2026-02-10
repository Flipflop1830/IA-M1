export interface Destination {
  id: string
  title: string
  era: string
  image: string
  shortDescription: string
  context: string
  activities: string[]
  riskLevel: "Faible" | "Modéré" | "Élevé"
  duration: string
  budget: string
  tags: string[]
}

export const destinations: Destination[] = [
    {
        id: "paris-1889",
        title: "Paris 1889",
        era: "Belle Époque",
        image: "/Paris 1-1.jpeg",
        shortDescription:
            "Revivez l'inauguration de la Tour Eiffel lors de l'Exposition Universelle.",
        context:
            "Plongez au coeur de la Belle Époque parisienne. L'Exposition Universelle de 1889 célèbre le centenaire de la Révolution française avec une prouesse d'ingénierie sans précédent : la Tour Eiffel. Découvrez un Paris bouillonnant d'innovations, de culture et d'élégance.",
        activities: [
            "Assister à l'inauguration de la Tour Eiffel",
            "Flâner dans les pavillons de l'Exposition Universelle",
            "Dîner dans un café littéraire avec les artistes de l'époque",
        ],
        riskLevel: "Faible",
        duration: "3 jours",
        budget: "À partir de 12 500 €",
        tags: ["Culture", "Art", "Histoire"],
    },
    {
        id: "cretaceous",
        title: "Crétacé",
        era: "-65 millions d'années",
        image: "/Crétacé 1-1.jpeg",
        shortDescription:
            "Explorez un monde dominé par les dinosaures dans une nature primitive et majestueuse.",
        context:
            "Remontez à l'ère des géants. Le Crétacé supérieur vous plonge dans un monde où les Tyrannosaures règnent en maîtres. Sous la protection de nos boucliers temporels, observez des créatures disparues depuis 65 millions d'années dans leur habitat naturel.",
        activities: [
            "Safari préhistorique en véhicule blindé temporel",
            "Observation d'une colonie de Tricératops",
            "Survol des plaines du Crétacé en aéronef furtif",
        ],
        riskLevel: "Élevé",
        duration: "5 jours",
        budget: "À partir de 45 000 €",
        tags: ["Aventure", "Nature", "Sensations"],
    },
    {
        id: "florence-1504",
        title: "Florence 1504",
        era: "Renaissance",
        image: "/Renaissance 1-1.jpeg",
        shortDescription:
            "Découvrez le berceau de la Renaissance et l'atelier de Michel-Ange.",
        context:
            "Florence, 1504 : Michel-Ange achève son David, Léonard de Vinci peint la Joconde. Vous êtes au coeur de la plus grande effervescence artistique de l'histoire de l'humanité. Marchez dans les rues où les Médicis ont façonné le monde moderne.",
        activities: [
            "Visite privée de l'atelier de Michel-Ange",
            "Banquet Renaissance au Palazzo Vecchio",
            "Cours de peinture avec un maître de la bottega",
        ],
        riskLevel: "Modéré",
        duration: "4 jours",
        budget: "À partir de 18 000 €",
        tags: ["Art", "Culture", "Gastronomie"],
    },
];
