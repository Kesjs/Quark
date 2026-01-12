// app/api/vision-analyze/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { VisionPipeline } from '../../../lib/vision/vision-pipeline';

export async function POST(request: NextRequest) {
  try {
    console.log('📸 Réception requête analyse Vision IA...');

    // Parser le formulaire multipart
    const formData = await request.formData();
    const imageFile = formData.get('image') as File;
    const outputFormat = formData.get('format') as string || 'html';

    if (!imageFile) {
      return NextResponse.json(
        { error: 'Aucune image fournie' },
        { status: 400 }
      );
    }

    // Convertir l'image en Buffer
    const arrayBuffer = await imageFile.arrayBuffer();
    const imageBuffer = Buffer.from(arrayBuffer);

    // Initialiser le pipeline Vision
    const openaiApiKey = process.env.OPENAI_API_KEY;
    if (!openaiApiKey) {
      console.error('❌ Clé OPENAI_API_KEY manquante');
      return NextResponse.json(
        { error: 'Configuration serveur incorrecte' },
        { status: 500 }
      );
    }

    const pipeline = new VisionPipeline({ openaiApiKey });

    // Traiter l'image
    const result = await pipeline.processImage(imageBuffer, {
      outputFormat: outputFormat as 'html' | 'json'
    });

    console.log('✅ Analyse Vision IA terminée avec succès');

    // Retourner le résultat
    if (outputFormat === 'json') {
      return NextResponse.json({
        success: true,
        data: {
          analysis: result.json,
          normalized: result.normalized
        }
      });
    } else {
      return NextResponse.json({
        success: true,
        data: {
          html: result.html
        }
      });
    }

  } catch (error) {
    console.error('❌ Erreur API Vision:', error);
    
    return NextResponse.json(
      { 
        error: 'Erreur lors de l\'analyse',
        details: error instanceof Error ? error.message : 'Erreur inconnue'
      },
      { status: 500 }
    );
  }
}
