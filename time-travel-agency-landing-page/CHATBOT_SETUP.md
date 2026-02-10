# Configuration du Chatbot IA

Le chatbot utilise une vraie IA pour répondre aux questions des utilisateurs.

## Option 1 : Groq API (Recommandé - Gratuit et Rapide)

1. Créez un compte gratuit sur [Groq Console](https://console.groq.com/)
2. Générez une clé API gratuite
3. Créez un fichier `.env` à la racine du projet
4. Ajoutez votre clé API :
   ```
   GROQ_API_KEY=votre_cle_api_ici
   ```
5. Redémarrez le serveur de développement

**Avantages** : Gratuit, très rapide, modèle Llama 3.1 8B

## Option 2 : Hugging Face (Gratuit mais plus lent)

1. Créez un compte sur [Hugging Face](https://huggingface.co/)
2. Générez un token sur [Settings > Access Tokens](https://huggingface.co/settings/tokens)
3. Ajoutez dans votre `.env` :
   ```
   HUGGINGFACE_API_KEY=votre_token_ici
   ```
4. Modifiez `app/api/chat/route.ts` pour utiliser Hugging Face

## Option 3 : Sans clé API (Fallback)

Si aucune clé API n'est configurée, le système utilise un système de réponses intelligentes basé sur des patterns. Les réponses seront moins naturelles mais fonctionnelles.

## Test

Une fois configuré, testez le chatbot en ouvrant la fenêtre de chat en bas à droite de la page.
