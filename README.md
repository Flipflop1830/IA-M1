# TimeTravel Agency - Site Web de Voyage Temporel

## 👥 Équipe de Développement

- **Alexandre Cadel**
- **Maixent Daime**
- **Hugo Barret**

## 📋 Description du Projet

TimeTravel Agency est une landing page moderne et interactive pour une agence de voyage temporel fictive. Le site propose une expérience immersive permettant aux utilisateurs de découvrir et réserver des voyages vers différentes époques historiques : Paris 1889 (Belle Époque), Florence 1504 (Renaissance), et le Crétacé (-65 millions d'années).

Le projet intègre des fonctionnalités d'intelligence artificielle pour personnaliser l'expérience utilisateur, avec un chatbot intelligent, un quiz de recommandation, et une génération dynamique de descriptions personnalisées.

## 🛠️ Technologies Utilisées

### Framework & Langages
- **Next.js 16.1.6** - Framework React avec App Router
- **React 19.2.3** - Bibliothèque UI
- **TypeScript 5.7.3** - Typage statique
- **Tailwind CSS 3.4.17** - Framework CSS utilitaire

### Bibliothèques UI
- **Radix UI** - Composants accessibles (Dialog, Select, Accordion, etc.)
- **Framer Motion 12.34.0** - Animations et transitions
- **Lucide React** - Icônes
- **React Day Picker 9.4.4** - Sélecteur de dates
- **React Hook Form 7.54.1** - Gestion de formulaires
- **Zod 3.24.1** - Validation de schémas

### Outils de Développement
- **Turbopack** - Bundler rapide (via Next.js)
- **PostCSS** - Traitement CSS
- **Autoprefixer** - Préfixes CSS automatiques
- **ESLint** - Linter JavaScript/TypeScript

## ✨ Fonctionnalités Implémentées

### 🎯 Navigation & Interface
- **Navbar responsive** avec menu mobile animé
- **Hero Section** avec vidéo d'arrière-plan en boucle
- **Sections animées** avec effets de scroll (fade-in, slide-up)
- **Design cohérent** avec thème sombre et accents dorés

### 🗺️ Destinations
- **3 destinations exclusives** avec descriptions détaillées
- **Cartes interactives** avec animations au hover
- **Modal de détails** avec informations complètes
- **Système de tags** pour catégoriser les destinations

### 🤖 Chatbot Intelligent
- **Widget flottant** en bas à droite
- **Réponses contextuelles** basées sur les questions
- **Suggestions automatiques** pour guider la conversation
- **Intégration IA** avec Groq API (modèle Llama 3.1 8B)
- **Fallback intelligent** si l'IA n'est pas disponible

### 🎲 Quiz de Recommandation Personnalisée
- **4 questions interactives** pour découvrir les préférences
- **Algorithme de scoring** pour recommander la destination idéale
- **Explication personnalisée** basée sur les réponses
- **Pré-remplissage automatique** du formulaire de réservation

### 📝 Formulaire de Réservation
- **Génération dynamique de description** avec IA
- **Auto-complétion intelligente** :
  - Suggestions de dates basées sur la destination
  - Recommandations de nombre de voyageurs selon le risque
- **Sélection de préférences** (Art, Nature, Aventure, Architecture, Gastronomie)
- **Tolérance au risque** (Prudent / Aventurier)
- **Récapitulatif en temps réel**

### 🎨 Animations & Effets
- **Animations au scroll** avec Framer Motion
- **Transitions fluides** entre les sections
- **Effets hover** sur tous les éléments interactifs
- **Indicateurs de chargement** animés
- **Animations de particules** dans la hero section

## 🤖 Outils IA Utilisés (Transparence)

### Modèles d'IA
- **Groq API** - Modèle Llama 3.1 8B Instant
  - Utilisé pour : Chatbot et génération de descriptions personnalisées
  - **Gratuit** avec limitations de rate
  - Documentation : https://console.groq.com/

- **Hugging Face Inference API** (Fallback)
  - Modèle : Mistral-7B-Instruct-v0.2
  - Utilisé en cas d'indisponibilité de Groq
  - **Gratuit** avec limitations

### Systèmes de Fallback
- **Système de réponses intelligentes** basé sur des patterns
- **Algorithme de scoring** pour le quiz de recommandation
- Fonctionne sans connexion API si nécessaire

### Utilisation de l'IA
1. **Chatbot** : Réponses contextuelles aux questions des utilisateurs
2. **Génération de descriptions** : Descriptions personnalisées selon les intérêts
3. **Recommandations** : Analyse des préférences pour suggérer des destinations

## 🚀 Instructions d'Installation

### Prérequis
- Node.js 18+ 
- npm, yarn, ou pnpm

### Installation

1. **Cloner le repository**
   ```bash
   git clone <repository-url>
   cd time-travel-agency-landing-page
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```

3. **Configurer les variables d'environnement**
   
   Créer un fichier `.env` à la racine du projet :
   ```env
   GROQ_API_KEY=votre_cle_api_groq
   ```
   
   Pour obtenir une clé API Groq gratuite :
   - Créer un compte sur https://console.groq.com/
   - Générer une clé API
   - L'ajouter dans le fichier `.env`

4. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```
   
   Le site sera accessible sur http://localhost:3000

5. **Build de production**
   ```bash
   npm run build
   npm start
   ```

### Configuration Optionnelle

- **Sans clé API** : Le site fonctionne avec un système de fallback intelligent
- **Hugging Face** : Alternative à Groq (voir `CHATBOT_SETUP.md`)

## 📚 Structure du Projet

```
time-travel-agency-landing-page/
├── app/
│   ├── api/
│   │   ├── chat/              # API chatbot IA
│   │   └── generate-description/ # API génération descriptions
│   ├── globals.css             # Styles globaux
│   ├── layout.tsx              # Layout principal
│   └── page.tsx                # Page d'accueil
├── components/
│   ├── ui/                     # Composants UI réutilisables
│   ├── hero-section.tsx        # Section hero avec vidéo
│   ├── navbar.tsx              # Navigation
│   ├── destinations-section.tsx # Section destinations
│   ├── booking-section.tsx     # Formulaire de réservation
│   ├── recommendation-quiz.tsx # Quiz de recommandation
│   ├── quiz-section.tsx        # Section quiz
│   ├── chatbot-widget.tsx     # Widget chatbot
│   └── ...
├── lib/
│   ├── destinations.ts         # Données des destinations
│   ├── chatbot.ts              # Logique chatbot (fallback)
│   └── utils.ts                # Utilitaires
├── public/
│   ├── rendu ia.mp4            # Vidéo hero
│   └── *.jpeg                  # Images destinations
└── package.json
```

## 🎨 Assets & Crédits

### Images & Vidéos
- **Vidéo hero** : `rendu ia.mp4` - Générée par IA
- **Images destinations** :
  - `Paris 1-1.jpeg` - Paris 1889
  - `Renaissance 1-1.jpeg` - Florence 1504
  - `Crétacé 1-1.jpeg` - Crétacé
  - Générées par IA

### APIs & Services
- **Groq API** - https://console.groq.com/
  - Modèle : Llama 3.1 8B Instant
  - Licence : Gratuit avec limitations
  
- **Hugging Face Inference API** - https://huggingface.co/
  - Modèle : Mistral-7B-Instruct-v0.2
  - Licence : Open source

### Bibliothèques Open Source
- **Next.js** - MIT License
- **React** - MIT License
- **Framer Motion** - MIT License
- **Radix UI** - MIT License
- **Tailwind CSS** - MIT License
- **Lucide Icons** - ISC License

### Fonts
- **Playfair Display** - Google Fonts (OFL)
- **Inter** - Google Fonts (OFL)

## 📝 Notes Techniques

### Performance
- Utilisation de Turbopack pour un build rapide
- Images optimisées avec Next.js Image
- Animations optimisées avec Framer Motion
- Lazy loading des composants

### Accessibilité
- Composants Radix UI accessibles (ARIA)
- Navigation au clavier
- Contraste de couleurs respecté
- Labels et descriptions appropriés

### Responsive Design
- Mobile-first approach
- Breakpoints Tailwind (sm, md, lg)
- Menu mobile adaptatif
- Grilles flexibles

## 🔧 Scripts Disponibles

```bash
npm run dev      # Démarre le serveur de développement
npm run build    # Build de production
npm run start    # Lance le serveur de production
npm run lint     # Vérifie le code avec ESLint
```

## 📄 Licence

Ce projet est un projet éducatif/démonstratif. Les images et vidéos générées par IA sont utilisées à des fins de démonstration uniquement.

## 🙏 Remerciements

- **Groq** pour l'API gratuite et rapide
- **Hugging Face** pour les modèles open source
- **Radix UI** pour les composants accessibles
- **Framer Motion** pour les animations fluides
- La communauté open source pour les outils utilisés

---

**Développé avec ❤️ par l'équipe TimeTravel Agency**
