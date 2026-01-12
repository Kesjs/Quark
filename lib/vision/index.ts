// lib/vision/index.ts - Point d'entrée principal du système Vision IA

export { ImageAnalyzer, UIComponent, UIAnalysis } from './image-analyzer';
export { UINormalizer, NormalizedComponent } from './ui-normalizer';
export { HTMLGenerator } from './html-generator';
export { VisionPipeline, VisionPipelineOptions } from './vision-pipeline';

// Export par défaut pour faciliter l'utilisation
export { VisionPipeline as default } from './vision-pipeline';
