// lib/vision/ui-normalizer.ts
import { UIComponent, UIAnalysis } from './image-analyzer';

export interface NormalizedComponent {
  type: string;
  className: string;
  content?: string;
  children?: NormalizedComponent[];
  attributes?: Record<string, any>;
}

export class UINormalizer {
  static normalize(uiAnalysis: UIAnalysis): NormalizedComponent {
    return {
      type: 'page',
      className: 'ui-page',
      children: uiAnalysis.children.map(child => this.normalizeComponent(child))
    };
  }

  private static normalizeComponent(component: UIComponent): NormalizedComponent {
    const normalized: NormalizedComponent = {
      type: component.type,
      className: this.generateClassName(component)
    };

    // Contenu
    if (component.content) {
      normalized.content = component.content;
    }

    // Attributs spécifiques
    if (component.attributes) {
      normalized.attributes = { ...component.attributes };
    }

    // Enfants récursifs
    if (component.children && component.children.length > 0) {
      normalized.children = component.children.map(child => this.normalizeComponent(child));
    }

    return normalized;
  }

  private static generateClassName(component: UIComponent): string {
    const classes: string[] = [];

    // Classes de base
    classes.push(`ui-${component.type}`);

    // Variantes
    if (component.variant) {
      classes.push(component.variant);
    }

    // Layout spécifiques
    if (component.layout) {
      classes.push(`layout-${component.layout}`);
    }

    // Grid columns
    if (component.columns) {
      classes.push(`grid-cols-${component.columns}`);
    }

    // Classes spéciales par type
    switch (component.type) {
      case 'navbar':
        classes.push('navbar');
        break;
      case 'section':
        classes.push('section');
        if (component.layout === 'grid') {
          classes.push('grid');
        }
        break;
      case 'card':
        classes.push('card');
        break;
      case 'button':
        classes.push('button');
        break;
      case 'text':
        classes.push('text');
        if (component.variant === 'label') {
          classes.push('label');
        }
        break;
      case 'stat':
      case 'metric':
        classes.push('stat', 'metric');
        break;
    }

    return classes.join(' ');
  }
}
