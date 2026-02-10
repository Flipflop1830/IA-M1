# Dépannage du Chatbot IA

## Problème : La clé API ne fonctionne pas

### Vérifications à faire :

1. **Redémarrer le serveur de développement**
   ```bash
   # Arrêtez le serveur (Ctrl+C) et relancez :
   npm run dev
   ```
   ⚠️ Next.js ne charge les variables `.env` qu'au démarrage !

2. **Vérifier le format du fichier `.env`**
   - Le fichier doit être à la racine du projet (même niveau que `package.json`)
   - Pas d'espaces autour du `=`
   - Pas de guillemets autour de la clé
   ```
   ✅ BON : GROQ_API_KEY=gsk_abc123...
   ❌ MAUVAIS : GROQ_API_KEY = "gsk_abc123..."
   ❌ MAUVAIS : GROQ_API_KEY='gsk_abc123...'
   ```

3. **Vérifier la console du navigateur**
   - Ouvrez les outils de développement (F12)
   - Allez dans l'onglet "Console"
   - Envoyez un message dans le chatbot
   - Regardez les messages de log (🔑, 📤, 📥, ✅, ❌)

4. **Vérifier les logs du serveur**
   - Dans le terminal où tourne `npm run dev`
   - Vous devriez voir des logs comme :
     - `🔑 Clé API présente: Oui`
     - `📤 Envoi de la requête à Groq API...`
     - `📥 Statut de la réponse: 200 OK`

5. **Tester la clé API directement**
   ```bash
   curl -X POST https://api.groq.com/openai/v1/chat/completions \
     -H "Authorization: Bearer VOTRE_CLE_API" \
     -H "Content-Type: application/json" \
     -d '{
       "model": "llama-3.1-8b-instant",
       "messages": [{"role": "user", "content": "Bonjour"}],
       "max_tokens": 50
     }'
   ```

### Erreurs courantes :

**Erreur 401 (Unauthorized)**
- La clé API est invalide ou expirée
- Vérifiez sur https://console.groq.com/ que la clé est active

**Erreur 429 (Too Many Requests)**
- Vous avez dépassé la limite gratuite
- Attendez quelques minutes ou passez à un plan payant

**Erreur 500 (Server Error)**
- Problème temporaire avec Groq
- Le système utilisera automatiquement le fallback

**Pas d'erreur mais fallback utilisé**
- Vérifiez les logs du serveur pour voir pourquoi
- La clé API n'est peut-être pas chargée (redémarrer le serveur)

### Solution de secours :

Si rien ne fonctionne, le système utilise automatiquement un fallback intelligent qui répond aux questions courantes sans IA.
