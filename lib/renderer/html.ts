import { UIRoot, validateUI } from '../ui-schema';
import { IRenderer, RendererOptions } from './types';

const DEFAULT_OPTIONS: Required<RendererOptions> = {
  indent: 2, indentChar: ' ', lineEnding: '\n',
  minify: false, inlineStyles: false, classPrefix: 'ui-'
};

export class HTMLRenderer implements IRenderer {

  render(uiTree: UIRoot, options: RendererOptions = {}): string {
    validateUI(uiTree);
    const opts = {...DEFAULT_OPTIONS,...options};
    
    // Générer le HTML complet avec lien CSS
    const htmlContent = this.renderElement(uiTree,0,opts);
    
    return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UI Généré</title>
    <link rel="stylesheet" href="/ui.css">
</head>
<body>
${htmlContent}
</body>
</html>`;
  }

  private renderElement(el: any, level: number, opts: Required<RendererOptions>): string {
    const indent = opts.indentChar.repeat(level*opts.indent);
    const nextLevel = level+1;
    let inner = '';
    if(el.children) inner = el.children.map((c:any)=>this.renderElement(c,nextLevel,opts)).join('');

    const classAttr = el.className?` class="${el.className}"`:'';
    const styleAttr = (opts.inlineStyles && el.style)?` style="${this.getStyle(el.style)}"`:'';

    switch(el.type){
      case 'text':
        return `${indent}<p${classAttr}${styleAttr}>${this.escape(el.content||'')}</p>${opts.lineEnding}`;
      case 'button':
        return `${indent}<button${classAttr}${styleAttr}>${this.escape(el.text||'Action')}</button>${opts.lineEnding}`;
      case 'image':
        return `${indent}<img${classAttr}${styleAttr} src="${el.src||''}" alt="${el.alt||''}">${opts.lineEnding}`;
      case 'group':
      case 'card':
      case 'section':
        return `${indent}<div${classAttr}${styleAttr}>${opts.lineEnding}${inner}${indent}</div>${opts.lineEnding}`;
      default:
        return `${indent}<!-- Unsupported: ${el.type} -->${opts.lineEnding}`;
    }
  }

  private getStyle(style: Record<string,string>): string {
    return Object.entries(style).map(([k,v])=>`${k}:${v};`).join(' ');
  }

  private escape(str: string): string {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#039;');
  }
}

export const createHTMLRenderer = (): HTMLRenderer=>new HTMLRenderer();
