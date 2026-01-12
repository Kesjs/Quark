# Vision IA UI Generator

Architecture moderne basée sur GPT-4o Mini Vision pour transformer des images d'interfaces en code HTML propre.

## 🏗️ Architecture

```
Upload Image → GPT-4o Mini Vision → JSON UI → Normalization → HTML Generator
```

## 📁 Structure

```
lib/vision/
├── index.ts              # Point d'entrée principal
├── image-analyzer.ts     # Analyse avec GPT-4o Mini Vision
├── ui-normalizer.ts      # Normalisation design system
├── html-generator.ts     # Génération HTML moderne
└── vision-pipeline.ts    # Pipeline complet

app/
├── api/vision-analyze/  # API endpoint
└── vision/              # Interface utilisateur

public/
└── vision-ui.css         # Design system complet
```

## 🚀 Utilisation

### 1. Configuration
```bash
# Ajouter votre clé OpenAI dans .env.local
OPENAI_API_KEY=sk-votre-clé-ici
```

### 2. Démarrage
```bash
npm run dev
```

### 3. Accès
http://localhost:3000/vision

## 🎯 Fonctionnalités

- ✅ Analyse Vision IA avec GPT-4o Mini
- ✅ JSON structuré et hiérarchique
- ✅ Design system moderne
- ✅ HTML responsive et propre
- ✅ Interface utilisateur intuitive
- ✅ Téléchargement des résultats

## 💰 Coûts

- **GPT-4o Mini** : ~$0.15 pour 1M tokens
- **1 analyse** : ~$0.002 (2 millièmes de dollar)
- **100 analyses** : ~$0.20
- **1000 analyses** : ~$2.00

## 🎨 Design System

Classes CSS modernes :
- `.ui-navbar` - Navigation
- `.ui-section` - Sections principales
- `.ui-card` - Cartes et conteneurs
- `.ui-button` - Boutons (primary/secondary)
- `.ui-text` - Textes et labels
- `.ui-stat` - Statistiques et métriques

## 🔄 Pipeline

1. **Image Analyzer** : GPT-4o Mini Vision analyse l'image
2. **UI Normalizer** : Convertit en composants normalisés
3. **HTML Generator** : Génère HTML avec design system
4. **API Endpoint** : Interface REST pour l'upload
5. **Frontend** : Interface React pour l'upload et preview
