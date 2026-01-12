// lib/vision/vision-pipeline.ts
import { ImageAnalyzer, UIAnalysis } from './image-analyzer';
import { UINormalizer, NormalizedComponent } from './ui-normalizer';
import { HTMLGenerator } from './html-generator';

export interface VisionPipelineOptions {
  openaiApiKey?: string;
  outputFormat?: 'html' | 'json';
}

export class VisionPipeline {
  private analyzer: ImageAnalyzer;

  constructor(options: VisionPipelineOptions = {}) {
    if (!options.openaiApiKey) {
      throw new Error('Clé API OpenAI requise');
    }
    
    this.analyzer = new ImageAnalyzer(options.openaiApiKey);
  }

  async processImage(
    imageBuffer: Buffer,
    options: VisionPipelineOptions = {}
  ): Promise<{ html?: string; json?: UIAnalysis; normalized?: NormalizedComponent }> {
    console.log('🚀 Démarrage pipeline Vision IA...');

    try {
      // ÉTAPE 1: Analyse Vision IA
      console.log('📸 Étape 1: Analyse par Vision IA...');
      const uiAnalysis = await this.analyzer.analyzeImage(imageBuffer);

      // ÉTAPE 2: Normalisation
      console.log('⚙️ Étape 2: Normalisation du design system...');
      const normalizedUI = UINormalizer.normalize(uiAnalysis);

      // ÉTAPE 3: Génération HTML
      console.log('🎨 Étape 3: Génération HTML...');
      const html = HTMLGenerator.generate(normalizedUI);

      console.log('✅ Pipeline Vision IA terminé !');

      // Retourner selon le format demandé
      const result: any = {};
      
      if (options.outputFormat === 'json' || !options.outputFormat) {
        result.json = uiAnalysis;
        result.normalized = normalizedUI;
      }
      
      if (options.outputFormat === 'html' || !options.outputFormat) {
        result.html = html;
      }

      return result;

    } catch (error) {
      console.error('❌ Erreur pipeline Vision:', error);
      
      // HTML d'erreur
      const errorHTML = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Erreur</title>
    <link rel="stylesheet" href="/ui.css">
</head>
<body>
    <div class="ui-page">
        <div class="ui-card">
            <p class="ui-text">❌ Erreur lors de l'analyse</p>
            <p class="ui-text">${error instanceof Error ? error.message : 'Erreur inconnue'}</p>
        </div>
    </div>
</body>
</html>`;

      return { html: errorHTML };
    }
  }

  // Méthode utilitaire pour tester rapidement
  async testWithBase64(base64Image: string): Promise<any> {
    // Convertir base64 en Buffer
    const base64Data = base64Image.replace(/^data:image\/[a-z]+;base64,/, '');
    const imageBuffer = Buffer.from(base64Data, 'base64');
    
    return this.processImage(imageBuffer, { outputFormat: 'html' });
  }
}
