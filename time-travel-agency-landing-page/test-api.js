// Script de test pour vérifier la clé API Groq
// Exécutez avec : node test-api.js

require('dotenv').config({ path: '.env' })

const apiKey = process.env.GROQ_API_KEY

console.log('🔍 Test de la configuration API...\n')

if (!apiKey) {
  console.log('❌ ERREUR : Aucune clé API trouvée dans .env')
  console.log('📝 Vérifiez que votre fichier .env contient : GROQ_API_KEY=votre_cle')
  process.exit(1)
}

if (apiKey === 'your_groq_api_key_here') {
  console.log('❌ ERREUR : Clé API par défaut détectée')
  console.log('📝 Remplacez "your_groq_api_key_here" par votre vraie clé API')
  process.exit(1)
}

console.log('✅ Clé API trouvée:', apiKey.substring(0, 10) + '...')
console.log('📤 Test de connexion à Groq API...\n')

fetch('https://api.groq.com/openai/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`,
  },
  body: JSON.stringify({
    model: 'llama-3.1-8b-instant',
    messages: [{ role: 'user', content: 'Dis bonjour' }],
    max_tokens: 20,
  }),
})
  .then(async (response) => {
    console.log('📥 Statut:', response.status, response.statusText)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.log('❌ Erreur:', errorText)
      process.exit(1)
    }
    
    return response.json()
  })
  .then((data) => {
    console.log('✅ SUCCÈS ! Réponse de l\'IA:', data.choices[0].message.content)
    console.log('\n🎉 Votre clé API fonctionne correctement !')
  })
  .catch((error) => {
    console.log('❌ Erreur de connexion:', error.message)
    console.log('\n💡 Vérifiez votre connexion internet et réessayez')
    process.exit(1)
  })
