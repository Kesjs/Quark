// lib/index.ts - Point d'entrée principal de la librairie

// Vision IA System
export { VisionPipeline, ImageAnalyzer, UINormalizer, HTMLGenerator } from './vision';
export type { UIComponent, UIAnalysis, NormalizedComponent, VisionPipelineOptions } from './vision';

// Legacy exports (compatibilité)
export { OCRProcessor } from './analysis/ocr-processor';
export { UITreeBuilder } from './analysis/ui-tree-builder';
export { HTMLRenderer } from './renderer/html';
