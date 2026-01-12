// lib/vision/image-analyzer.ts
import OpenAI from 'openai';

export interface UIComponent {
  type: 'page' | 'navbar' | 'section' | 'card' | 'button' | 'text' | 'input' | 'image' | 'stat' | 'metric';
  layout?: 'column' | 'row' | 'grid';
  content?: string;
  value?: string;
  variant?: string;
  brand?: string;
  items?: string[];
  columns?: number;
  children?: UIComponent[];
  className?: string;
  attributes?: Record<string, any>;
}

export interface UIAnalysis {
  type: 'page';
  layout: 'column' | 'row' | 'grid';
  children: UIComponent[];
  metadata?: {
    confidence: number;
    description: string;
  };
}

export class ImageAnalyzer {
  private openai: OpenAI;

  constructor(apiKey: string) {
    this.openai = new OpenAI({ apiKey });
  }

  async analyzeImage(imageBuffer: Buffer): Promise<UIAnalysis> {
    const base64Image = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;

    const prompt = `Analyse cette image d'interface utilisateur. Décris-la sous forme d'un arbre UI JSON avec cette structure exacte :

{
  "type": "page",
  "layout": "column",
  "children": [
    {
      "type": "navbar",
      "brand": "nom du site",
      "items": ["item1", "item2"]
    },
    {
      "type": "section", 
      "layout": "grid",
      "columns": 3,
      "children": [
        {
          "type": "card",
          "children": [
            {"type": "text", "variant": "label", "content": "titre"},
            {"type": "stat", "value": "1234"}
          ]
        }
      ]
    },
    {
      "type": "button",
      "content": "texte du bouton",
      "variant": "primary"
    }
  ]
}

Règles importantes :
- Détecte TOUS les éléments visibles (textes, boutons, formulaires, images)
- Respecte la hiérarchie visuelle (conteneurs → éléments)
- Identifie les types : navbar, section, card, button, text, input, image
- Pour les textes : content = texte exact
- Pour les boutons : content = texte, variant = primary/secondary
- Pour les stats : value = valeur numérique
- Retourne SEULEMENT le JSON, pas de commentaire
- Sois précis sur les positions et relations entre éléments`;

    try {
      const response = await this.openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: prompt
              },
              {
                type: "image_url",
                image_url: {
                  url: base64Image
                }
              }
            ]
          }
        ],
        max_tokens: 4000,
        temperature: 0.1
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error('Pas de réponse de l\'IA');
      }

      // Nettoyer et parser le JSON
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Réponse invalide de l\'IA');
      }

      const uiJson = JSON.parse(jsonMatch[0]);
      
      console.log('🔍 Analyse Vision IA terminée');
      console.log(`📊 ${this.countComponents(uiJson)} composants détectés`);

      return uiJson;

    } catch (error) {
      console.error('❌ Erreur analyse Vision:', error);
      
      // Fallback simple
      return {
        type: 'page',
        layout: 'column',
        children: [
          {
            type: 'text',
            content: 'Erreur analyse',
            variant: 'error'
          }
        ],
        metadata: {
          confidence: 0,
          description: `Erreur: ${error instanceof Error ? error.message : 'Inconnue'}`
        }
      };
    }
  }

  private countComponents(component: any): number {
    let count = 1;
    if (component.children) {
      component.children.forEach((child: any) => {
        count += this.countComponents(child);
      });
    }
    return count;
  }
}
