// app/api/generate/route.ts
import { NextResponse } from 'next/server';
import { UIRoot, validateUI } from '@/lib/ui-schema';
import { createHTMLRenderer, createReactRenderer } from '@/lib/renderer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface GenerateRequest {
  uiTree: UIRoot;
  format: 'html' | 'react';
}

export async function POST(request: Request) {
  try {
    // 1. Parse body
    let body: GenerateRequest;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Format de requête invalide' },
        { status: 400 }
      );
    }

    const { uiTree, format = 'html' } = body;

    // 2. Validate UI Tree
    try {
      console.log('Validation de l\'arbre UI...');
      validateUI(uiTree);
      console.log(' Arbre UI valide');
    } catch (error) {
      console.error(' Erreur de validation de l\'arbre UI:', {
        error: error.message,
        stack: error.stack,
        uiTree: JSON.stringify(uiTree, null, 2).substring(0, 1000) + '...' // Limiter la taille du log
      });
      return NextResponse.json(
        { 
          error: 'Arbre UI invalide', 
          details: error.message,
          validationError: true
        },
        { status: 400 }
      );
    }

    // 3. Generate code based on format
    let code: string;
    console.log(`Génération du code au format: ${format}`);
    
    try {
      if (format === 'html') {
        console.log('Création du renderer HTML...');
        const renderer = createHTMLRenderer();
        code = renderer.render(uiTree);
        console.log(' Code HTML généré avec succès');
      } else if (format === 'react') {
        console.log('Création du renderer React...');
        const renderer = createReactRenderer();
        code = renderer.render(uiTree);
        console.log(' Code React généré avec succès');
      } else {
        const errorMsg = `Format non supporté: ${format}. Utilisez "html" ou "react".`;
        console.error(errorMsg);
        return NextResponse.json(
          { 
            error: errorMsg,
            invalidFormat: true 
          },
          { status: 400 }
        );
      }
    } catch (error) {
      console.error(' Erreur lors du rendu:', {
        error: error.message,
        stack: error.stack,
        format: format,
        uiTreeType: typeof uiTree,
        uiTreeKeys: uiTree ? Object.keys(uiTree) : 'null'
      });
      
      return NextResponse.json(
        { 
          error: 'Erreur lors de la génération du code',
          details: error.message,
          errorType: error.constructor.name,
          stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
        },
        { 
          status: 500,
          headers: {
            'X-Error-Type': 'RenderingError',
            'X-Error-Message': error.message.substring(0, 100)
          }
        }
      );
    }

    // 4. Return the generated code
    return NextResponse.json({ 
      success: true,
      code
    });

  } catch (error) {
    console.error('Error in /api/generate:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { 
        error: 'Erreur lors de la génération du code',
        details: errorMessage
      },
      { status: 500 }
    );
  }
}