// lib/renderer/react.tsx
import React from 'react';
import { UIRoot } from '../ui-schema';
import { IRenderer, RendererOptions } from './types';

const DEFAULT_OPTIONS: Required<RendererOptions> = {
  indent: 2,
  indentChar: ' ',
  lineEnding: '\n'
};

export class ReactRenderer implements IRenderer {
  render(uiTree: UIRoot, options: RendererOptions = {}): string {
    const mergedOptions = { ...DEFAULT_OPTIONS, ...options };
    const componentName = this.getComponentName(uiTree);
    const componentContent = this.renderElement(uiTree, 1, mergedOptions);
    
    return [
      `import React from 'react';\n`,
      `export const ${componentName} = () => {`,
      `  return (`,
      componentContent,
      `  );`,
      `};\n`,
      `export default ${componentName};\n`
    ].join(mergedOptions.lineEnding);
  }

  renderElement(element: any, level: number, options: Required<RendererOptions>): string {
    const indent = options.indentChar.repeat(level * options.indent);
    const nextLevel = level + 1;

    switch (element.type) {
      case 'text':
        return this.renderText(element, level, options);
      case 'button':
        return this.renderButton(element, level, options);
      case 'image':
        return this.renderImage(element, level, options);
      case 'group':
        return this.renderGroup(element, level, options);
      case 'card':
        return this.renderCard(element, level, options);
      case 'section':
        return this.renderSection(element, level, options);
      default:
        return this.renderUnsupported(element, level, options);
    }
  }

  renderText(text: any, level: number, options: Required<RendererOptions>): string {
    const indent = options.indentChar.repeat(level * options.indent);
    let tag = 'p';
    
    if (text.role === 'heading') tag = 'h1';
    else if (text.role === 'subheading') tag = 'h2';
    else if (text.role === 'label') tag = 'label';
    else if (text.role === 'price') tag = 'span';
    
    const style = text.align ? ` style={{ textAlign: '${text.align}' }}` : '';
    return `${indent}<${tag}${style}>${this.escapeJsx(text.content || '')}</${tag}>${options.lineEnding}`;
  }

  renderButton(button: any, level: number, options: Required<RendererOptions>): string {
    const indent = options.indentChar.repeat(level * options.indent);
    let buttonClass = 'button';
    
    if (button.variant === 'primary') buttonClass += ' button--primary';
    else if (button.variant === 'secondary') buttonClass += ' button--secondary';
    else if (button.variant === 'outline') buttonClass += ' button--outline';
    
    const onClick = button.onClick ? ` onClick={${button.onClick}}` : '';
    
    return `${indent}<button className="${buttonClass}"${onClick}>${this.escapeJsx(button.text || '')}</button>${options.lineEnding}`;
  }

  renderImage(image: any, level: number, options: Required<RendererOptions>): string {
    const indent = options.indentChar.repeat(level * options.indent);
    const alt = image.alt || '';
    const width = image.width ? ` width={${image.width}}` : '';
    const height = image.height ? ` height={${image.height}}` : '';
    
    return `${indent}<img src="${this.escapeJsx(image.src)}" alt="${this.escapeJsx(alt)}"${width}${height} />${options.lineEnding}`;
  }

  renderGroup(group: any, level: number, options: Required<RendererOptions>): string {
    const indent = options.indentChar.repeat(level * options.indent);
    const nextLevel = level + 1;
    const children = (group.children || [])
      .map((child: any) => this.renderElement(child, nextLevel, options))
      .join('');

    let groupClass = 'group';
    if (group.layout === 'horizontal') groupClass += ' group--horizontal';
    else if (group.layout === 'grid') groupClass += ' group--grid';
    else groupClass += ' group--vertical';

    if (group.align) groupClass += ` group--align-${group.align}`;
    if (group.justify) groupClass += ` group--justify-${group.justify}`;
    if (group.wrap) groupClass += ' group--wrap';

    return [
      `${indent}<div className="${groupClass}">${options.lineEnding}`,
      children,
      `${indent}</div>${options.lineEnding}`
    ].join('');
  }

  renderCard(card: any, level: number, options: Required<RendererOptions>): string {
    const indent = options.indentChar.repeat(level * options.indent);
    const nextLevel = level + 1;
    const children = (card.children || [])
      .map((child: any) => this.renderElement(child, nextLevel, options))
      .join('');

    let cardClass = 'card';
    if (card.elevation) cardClass += ` card--elevation-${card.elevation}`;

    return [
      `${indent}<div className="${cardClass}">${options.lineEnding}`,
      card.image ? `${options.indentChar.repeat(nextLevel * options.indent)}<img src="${this.escapeJsx(card.image)}" className="card__image" />${options.lineEnding}` : '',
      card.title ? `${options.indentChar.repeat(nextLevel * options.indent)}<h3 className="card__title">${this.escapeJsx(card.title)}</h3>${options.lineEnding}` : '',
      children ? children : '',
      `${indent}</div>${options.lineEnding}`
    ].join('');
  }

  renderSection(section: any, level: number, options: Required<RendererOptions>): string {
    const indent = options.indentChar.repeat(level * options.indent);
    const nextLevel = level + 1;
    const children = (section.children || [])
      .map((child: any) => this.renderElement(child, nextLevel, options))
      .join('');

    let sectionClass = 'section';
    if (section.background) sectionClass += ` section--${section.background}`;

    return [
      `${indent}<section className="${sectionClass}">${options.lineEnding}`,
      section.title ? `${options.indentChar.repeat(nextLevel * options.indent)}<h2 className="section__title">${this.escapeJsx(section.title)}</h2>${options.lineEnding}` : '',
      section.subtitle ? `${options.indentChar.repeat(nextLevel * options.indent)}<p className="section__subtitle">${this.escapeJsx(section.subtitle)}</p>${options.lineEnding}` : '',
      children ? children : '',
      `${indent}</section>${options.lineEnding}`
    ].join('');
  }

  renderUnsupported(element: any, level: number, options: Required<RendererOptions>): string {
    console.warn(`Unsupported element type: ${element.type}`, element);
    return options.indentChar.repeat(level * options.indent) + 
           `{/* Unsupported element: ${element.type} */}` + 
           options.lineEnding;
  }

  private getComponentName(uiTree: UIRoot): string {
    if (uiTree.type === 'section' && uiTree.title) {
      return this.toPascalCase(uiTree.title) + 'Section';
    } else if (uiTree.type === 'card' && uiTree.title) {
      return this.toPascalCase(uiTree.title) + 'Card';
    }
    return 'GeneratedComponent';
  }

  private toPascalCase(str: string): string {
    return str
      .replace(/[^a-zA-Z0-9]+/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join('');
  }

  private escapeJsx(unsafe: string): string {
    return unsafe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
}

// Helper function to get a renderer instance
export const createReactRenderer = (): ReactRenderer => {
  return new ReactRenderer();
};