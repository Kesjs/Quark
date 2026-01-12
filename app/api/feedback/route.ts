import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const runtime = 'nodejs';

type FeedbackType = 'positive' | 'negative';

interface FeedbackRequest {
  type: FeedbackType;
  comment: string;
  codeInput?: string;
  codeOutput?: string;
  format?: string;
  metadata?: {
    userAgent?: string;
    viewport?: string;
    timestamp: string;
  };
}

export async function POST(request: Request) {
  try {
    // Vérifier la méthode HTTP
    if (request.method !== 'POST') {
      return new NextResponse('Méthode non autorisée', { status: 405 });
    }

    // Récupérer les données du feedback
    const body: FeedbackRequest = await request.json();
    const { type, comment, codeInput, codeOutput, format, metadata } = body;

    // Validation des données
    if (!type || !comment) {
      return NextResponse.json(
        { error: 'Type et commentaire sont requis' },
        { status: 400 }
      );
    }

    // Ici, vous pourriez enregistrer le feedback dans une base de données
    // Par exemple avec Prisma :
    /*
    await db.feedback.create({
      data: {
        type,
        comment,
        codeInput,
        codeOutput,
        format,
        metadata: metadata || {},
        createdAt: new Date(),
      },
    });
    */

    // Pour l'instant, on se contente de logger le feedback
    console.log('Nouveau feedback reçu:', {
      type,
      comment,
      format,
      metadata,
      timestamp: new Date().toISOString(),
    });

    // Si le feedback est négatif, on pourrait déclencher une alerte
    if (type === 'negative') {
      // Ici, vous pourriez envoyer une notification à votre équipe
      console.warn('Feedback négatif reçu:', comment);
    }

    // Réponse de succès
    return NextResponse.json(
      { success: true, message: 'Merci pour votre retour !' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Erreur lors du traitement du feedback:', error);
    
    return NextResponse.json(
      { 
        error: 'Une erreur est survenue lors du traitement de votre feedback',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}

// Optionnel : Ajouter une route GET pour récupérer les statistiques des feedbacks
export async function GET() {
  if (process.env.NODE_ENV !== 'development') {
    return new NextResponse('Non autorisé', { status: 403 });
  }

  try {
    // Ici, vous pourriez récupérer les statistiques des feedbacks
    // Par exemple :
    /*
    const stats = await db.feedback.groupBy({
      by: ['type'],
      _count: true,
    });
    */

    // Pour l'instant, on retourne des données factices
    const stats = [
      { type: 'positive', _count: 42 },
      { type: 'negative', _count: 8 },
    ];

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
