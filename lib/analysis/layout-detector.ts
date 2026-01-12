export interface LayoutBlock {
  id: string;
  type: string;
  bbox?: { x0: number; x1: number; y0: number; y1: number };
  properties?: {
    area: number;
    aspectRatio: number;
    hasText: boolean;
    textDensity: number;
    hasBackground: boolean;
    border: boolean;
    dominantColor: string;
    backgroundColor: string;
  };
}

export interface LayoutAnalysis {
  blocks: LayoutBlock[];
  hierarchy: any[];
  dimensions: { width: number; height: number };
  dominantColors: string[];
}

export class LayoutDetector {
  static async detectLayout(
    imageBuffer: Buffer,
    ocrResult: OCRResult,
    dimensions: { width: number; height: number }
  ): Promise<LayoutAnalysis> {
    console.log('🔍 Détection du layout...');

    const blocks: LayoutBlock[] = [];

    // Créer des blocs depuis les résultats OCR
    if (ocrResult.blocks && ocrResult.blocks.length > 0) {
      ocrResult.blocks.forEach((block, index) => {
        const area = (block.bbox.x1 - block.bbox.x0) * (block.bbox.y1 - block.bbox.y0);
        const aspectRatio = (block.bbox.x1 - block.bbox.x0) / (block.bbox.y1 - block.bbox.y0);

        // Détecter le type de bloc selon le contenu et la forme
        let blockType: LayoutBlock['type'] = 'container';
        if (block.text.toLowerCase().includes('button') || block.text.toLowerCase().includes('submit') || block.text.toLowerCase().includes('login')) {
          blockType = 'button';
        } else if (block.text.length < 50 && area < 10000) {
          blockType = 'text';
        }

        blocks.push({
          id: `block-${index}`,
          type: blockType,
          bbox: block.bbox,
          properties: {
            area,
            aspectRatio,
            hasText: block.text.trim().length > 0,
            textDensity: block.text.trim().length / area,
            hasBackground: blockType === 'button',
            border: blockType === 'button',
            dominantColor: '#1f2937', // Gris foncé pour le texte
            backgroundColor: blockType === 'button' ? '#3b82f6' : 'transparent'
          }
        });
      });
    }

    // Ajouter les mots individuels qui ne sont pas dans des blocs
    if (ocrResult.words && ocrResult.words.length > 0) {
      ocrResult.words.forEach((word, index) => {
        const area = (word.bbox.x1 - word.bbox.x0) * (word.bbox.y1 - word.bbox.y0);

        blocks.push({
          id: `word-${index}`,
          type: 'text',
          bbox: word.bbox,
          properties: {
            area,
            aspectRatio: (word.bbox.x1 - word.bbox.x0) / (word.bbox.y1 - word.bbox.y0),
            hasText: true,
            textDensity: 1,
            hasBackground: false,
            border: false,
            dominantColor: '#1f2937',
            backgroundColor: 'transparent'
          }
        });
      });
    }

    // Créer une hiérarchie simple
    const hierarchy = blocks.map((block, index) => ({
      parent: null,
      children: [],
      level: 0
    }));

    console.log(`✅ ${blocks.length} blocs détectés`);

    return {
      blocks,
      hierarchy,
      dimensions: { width: dimensions.width, height: dimensions.height },
      dominantColors: ['#3b82f6', '#1f2937', '#ffffff', '#f3f4f6']
    };
  }
}
