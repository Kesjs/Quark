// lib/renderer/types.ts
import { UIRoot } from '../ui-schema';

export interface RendererOptions {
  /** Number of spaces to use for indentation (default: 2) */
  indent?: number;
  
  /** Character to use for indentation (default: ' ') */
  indentChar?: string;
  
  /** Line ending character (default: '\n') */
  lineEnding?: string;
  
  /** Whether to minify the output HTML (default: false) */
  minify?: boolean;
  
  /** Whether to include inline styles (default: true) */
  inlineStyles?: boolean;
  
  /** Custom class name prefix (default: '') */
  classPrefix?: string;
}

export interface IRenderer {
  render(uiTree: any, options?: RendererOptions): string;
  renderElement(element: any, level: number, options: Required<RendererOptions>): string;
  renderText(text: any, level: number, options: Required<RendererOptions>): string;
  renderButton(button: any, level: number, options: Required<RendererOptions>): string;
  renderImage(image: any, level: number, options: Required<RendererOptions>): string;
  renderGroup(group: any, level: number, options: Required<RendererOptions>): string;
  renderSection(section: any, level: number, options: Required<RendererOptions>): string;
}