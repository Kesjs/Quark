// lib/vision/html-generator.ts
import { NormalizedComponent } from './ui-normalizer';

export class HTMLGenerator {
  static generate(normalizedUI: NormalizedComponent): string {
    const html = this.generateComponent(normalizedUI, 0);
    
    return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UI Généré par Vision IA</title>
    <link rel="stylesheet" href="/vision-ui.css">
</head>
<body>
${html}
</body>
</html>`;
  }

  private static generateComponent(component: NormalizedComponent, level: number = 0): string {
    const indent = '  '.repeat(level);
    const nextLevel = level + 1;
    
    let innerContent = '';
    if (component.children && component.children.length > 0) {
      innerContent = component.children
        .map(child => this.generateComponent(child, nextLevel))
        .join('\n');
    }

    switch (component.type) {
      case 'page':
        return `${indent}<div class="${component.className}">\n${innerContent}\n${indent}</div>`;
        
      case 'navbar':
        return this.generateNavbar(component, level);
        
      case 'section':
        return this.generateSection(component, level);
        
      case 'card':
        return this.generateCard(component, level);
        
      case 'button':
        return this.generateButton(component, level);
        
      case 'text':
        return this.generateText(component, level);
        
      case 'stat':
      case 'metric':
        return this.generateStat(component, level);
        
      case 'input':
        return this.generateInput(component, level);
        
      case 'image':
        return this.generateImage(component, level);
        
      default:
        return `${indent}<div class="${component.className}">${component.content || ''}${innerContent}</div>`;
    }
  }

  private static generateNavbar(component: NormalizedComponent, level: number): string {
    const indent = '  '.repeat(level);
    const brand = component.attributes?.brand || 'Brand';
    const items = component.attributes?.items || [];
    
    return `${indent}<nav class="${component.className}">
${indent}  <span class="navbar-brand">${brand}</span>
${indent}  <div class="navbar-items">
${items.map((item: string) => `${indent}    <span class="navbar-item">${item}</span>`).join('\n')}
${indent}  </div>
${indent}</nav>`;
  }

  private static generateSection(component: NormalizedComponent, level: number): string {
    const indent = '  '.repeat(level);
    const nextLevel = level + 1;
    
    const innerContent = component.children 
      ? component.children.map(child => this.generateComponent(child, nextLevel)).join('\n')
      : '';
    
    return `${indent}<section class="${component.className}">
${innerContent}
${indent}</section>`;
  }

  private static generateCard(component: NormalizedComponent, level: number): string {
    const indent = '  '.repeat(level);
    const nextLevel = level + 1;
    
    const innerContent = component.children 
      ? component.children.map(child => this.generateComponent(child, nextLevel)).join('\n')
      : (component.content || '');
    
    return `${indent}<div class="${component.className}">
${innerContent}
${indent}</div>`;
  }

  private static generateButton(component: NormalizedComponent, level: number): string {
    const indent = '  '.repeat(level);
    const content = component.content || 'Button';
    
    return `${indent}<button class="${component.className}">${content}</button>`;
  }

  private static generateText(component: NormalizedComponent, level: number): string {
    const indent = '  '.repeat(level);
    const content = component.content || '';
    const tag = component.className.includes('label') ? 'p' : 'span';
    
    return `${indent}<${tag} class="${component.className}">${content}</${tag}>`;
  }

  private static generateStat(component: NormalizedComponent, level: number): string {
    const indent = '  '.repeat(level);
    const value = component.content || component.attributes?.value || '0';
    
    return `${indent}<div class="${component.className}">${value}</div>`;
  }

  private static generateInput(component: NormalizedComponent, level: number): string {
    const indent = '  '.repeat(level);
    const placeholder = component.attributes?.placeholder || '';
    const type = component.attributes?.type || 'text';
    
    return `${indent}<input class="${component.className}" type="${type}" placeholder="${placeholder}">`;
  }

  private static generateImage(component: NormalizedComponent, level: number): string {
    const indent = '  '.repeat(level);
    const src = component.attributes?.src || '';
    const alt = component.content || component.attributes?.alt || 'Image';
    
    return `${indent}<img class="${component.className}" src="${src}" alt="${alt}">`;
  }
}
