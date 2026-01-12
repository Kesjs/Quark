# Pipeline d'Analyse d'Image UI

## Vue d'ensemble

Le nouveau pipeline d'analyse suit un flux structuré en 7 étapes pour convertir une image d'interface utilisateur en un arbre UI structuré et valide.

## Architecture du Pipeline

```
IMAGE
 ↓
[1] Prétraitement image
 ↓
[2] OCR (texte exact)
 ↓
[3] Détection de layout (blocs)
 ↓
[4] IA Vision sémantique (rôles UI)
 ↓
[5] Heuristiques UI (corrections)
 ↓
[6] UI Tree canonique (JSON strict)
 ↓
[7] Renderer déterministe
 ↓
HTML / React / Tailwind
```

## Étapes Détaillées

### [1] Prétraitement image
- **Objectif**: Optimiser l'image pour améliorer la détection
- **Actions**: Redimensionnement, amélioration du contraste, netteté
- **Module**: `ImagePreprocessor`

### [2] OCR (texte exact)
- **Objectif**: Extraire le texte avec précision maximale
- **Technologie**: Tesseract.js (gratuit et open-source)
- **Résultat**: Texte + positions (bounding boxes)
- **Module**: `OCRProcessor`

### [3] Détection de layout (blocs)
- **Objectif**: Identifier les blocs visuels et zones
- **Actions**: Détection des contours, création d'une carte des zones
- **Module**: `LayoutDetector`

### [4] IA Vision sémantique (rôles UI)
- **Objectif**: Attribuer des rôles sémantiques aux blocs
- **Rôles**: button, text, image, input, container, card, section, etc.
- **Module**: `SemanticAnalyzer`

### [5] Heuristiques UI (corrections)
- **Objectif**: Appliquer des règles intelligentes pour corriger les erreurs
- **Exemples**: bouton sans texte → conteneur, zone avec texte → input
- **Module**: `UIHeuristics`

### [6] UI Tree canonique (JSON strict)
- **Objectif**: Assembler l'arbre UI final normalisé
- **Format**: JSON respectant le schéma strict
- **Module**: `UITreeBuilder`

### [7] Renderer déterministe
- **Objectif**: Générer HTML/React/Tailwind prédictible
- **Caractéristique**: Sortie cohérente pour même entrée
- **Module**: `HTMLRenderer` (existant)

## Utilisation

### API Endpoint

```typescript
POST /api/analyze
Content-Type: application/json

{
  "image": "data:image/png;base64,iVBORw0KGgoAAAANS...",
  "options": {
    "mode": "full",        // "full" | "quick" | "debug"
    "strict": true,        // Validation stricte
    "minConfidence": 0.3   // Confiance minimale
  }
}
```

### Modes d'Analyse

#### `full` (par défaut)
- Pipeline complet avec toutes les étapes
- Métadonnées détaillées
- Validation stricte

#### `quick`
- Analyse simplifiée
- Confiance minimale réduite
- Temps de traitement plus rapide

#### `debug`
- Mode complet avec logs détaillés
- Informations de performance
- Métadonnées étendues

### Réponse

```typescript
{
  "success": true,
  "uiTree": {
    "type": "section",
    "children": [...]
  },
  "metadata": {
    "processingTime": 2500,
    "steps": [...],
    "totalBlocks": 12,
    "confidence": 0.85,
    "appliedRules": 5
  }
  // "debug": {...} // seulement en mode debug
}
```

## Configuration

### Options du Pipeline

```typescript
interface AnalysisPipelineOptions {
  imageProcessing?: {
    maxWidth?: number;        // 2048
    maxHeight?: number;       // 2048
    quality?: number;         // 0.9
    enhanceContrast?: boolean;// true
    sharpen?: boolean;        // true
  };
  ocr?: {
    language?: string;       // 'fra'
  };
  uiTree?: {
    strictMode?: boolean;    // true
    minConfidence?: number;  // 0.3
    preserveEmptyElements?: boolean; // false
    generateIds?: boolean;    // true
  };
  enableDebug?: boolean;     // false
}
```

## Modules Individuels

### ImagePreprocessor
```typescript
const result = await ImagePreprocessor.preprocess(imageFile, {
  maxWidth: 1024,
  enhanceContrast: true
});
```

### OCRProcessor
```typescript
const ocrResult = await OCRProcessor.extractText(imageBase64, 'fra');
```

### LayoutDetector
```typescript
const layout = await LayoutDetector.detectLayout(image, ocrResult, dimensions);
```

### SemanticAnalyzer
```typescript
const semantic = await SemanticAnalyzer.analyzeSemantics(layout, ocrResult, image);
```

### UIHeuristics
```typescript
const corrected = await UIHeuristics.applyHeuristics(semantic, ocrResult);
```

### UITreeBuilder
```typescript
const uiTree = await UITreeBuilder.buildUITree(heuristicResult, ocrResult);
```

## Règles Heuristiques

Le système inclut 10 règles heuristiques par défaut :

1. **button-text-validation** - Vérifie les boutons sans texte
2. **input-field-detection** - Détecte les champs de saisie
3. **card-content-grouping** - Regroupe le contenu en cartes
4. **navigation-pattern** - Identifie les menus de navigation
5. **header-title-promotion** - Détecte les titres en haut
6. **footer-detection** - Identifie les pieds de page
7. **button-action-words** - Détecte les mots d'action
8. **image-placeholder-detection** - Détecte les espaces image
9. **section-grouping** - Regroupe en sections
10. **text-content-validation** - Valide le contenu texte

### Ajouter des Règles Personnalisées

```typescript
UIHeuristics.addCustomRule({
  name: 'my-custom-rule',
  priority: 11,
  condition: (block, context, ocrResult) => {
    // Logique de condition
    return true;
  },
  action: (block, context, ocrResult) => {
    // Action de correction
    return block;
  }
});
```

## Performance

### Temps de Traitement Estimé
- **Mode quick**: ~2-3 secondes
- **Mode full**: ~5-8 secondes
- **Mode debug**: ~6-10 secondes

### Optimisations
- Redimensionnement automatique des images
- Cache des résultats OCR
- Parallélisation des traitements
- Filtre des blocs à faible confiance

## Erreurs Communes

### Tesseract.js non chargé
```bash
npm install tesseract.js
```

### Image trop grande
Le pipeline redimensionne automatiquement les images > 2048px

### Mémoire insuffisante
Utiliser le mode `quick` pour réduire l'usage mémoire

### OCR faible confiance
Augmenter le contraste dans le prétraitement

## Débogage

### Mode Debug
```typescript
const result = await AnalysisPipeline.analyzeWithDebug(imageFile, options);
console.log(result.debug.performance);
console.log(result.debug.quality);
```

### Logs Étape par Étape
Chaque étape logge sa progression et ses résultats

### Validation
```typescript
// Valider un arbre UI manuellement
const isValid = validateUI(uiTree);
```

## Migration depuis l'Ancien Système

L'ancien système utilisait directement Hugging Face. Le nouveau pipeline :

1. **Plus précis**: OCR Tesseract.js + IA Vision
2. **Plus contrôlé**: Heuristiques personnalisables
3. **Plus déterministe**: Résultats reproductibles
4. **Moins coûteux**: Tesseract.js est gratuit
5. **Plus structuré**: Pipeline modulaire

### Compatibilité
L'API reste compatible, ajoute simplement les nouvelles options et métadonnées.

## Développement

### Architecture Modulaire
Chaque étape est un module indépendant :
- Facile à tester individuellement
- Simple à remplacer/améliorer
- Logs détaillés pour le débogage

### Tests
```typescript
// Tester une étape spécifique
const ocrResult = await OCRProcessor.extractText(testImage);
console.log(`Mots trouvés: ${ocrResult.words.length}`);
```

### Extension
Ajouter de nouvelles étapes ou règles heuristiques sans modifier le code existant.
