import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface RequestBody {
  image: string;   // data:image/png;base64,...
  format: string;  // html | react | next
}

export async function POST(request: Request) {
  try {
    // 1. Parse body
    let body: RequestBody;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Format de requête invalide' },
        { status: 400 }
      );
    }

    const { image, format = 'html' } = body;

    // 2. Validation
    if (!image || !image.startsWith('data:image')) {
      return NextResponse.json(
        { error: 'Image manquante ou invalide' },
        { status: 400 }
      );
    }

    // 3. Clé API (serveur uniquement)
    const HF_TOKEN = process.env.HF_TOKEN;
    if (!HF_TOKEN) {
      return NextResponse.json(
        { error: 'HF_TOKEN non configuré' },
        { status: 500 }
      );
    }

    // 4. Modèle + endpoint CORRECT
    const MODEL = 'Qwen/Qwen2.5-VL-3B-Instruct';
    const API_URL = `https://router.huggingface.co/hf-inference/models/${MODEL}`;

    // 5. Prompt strict (SaaS, pas chatbot)
    const prompt = `
Tu es un générateur de code UI professionnel.

Analyse fidèlement l’interface visible sur l’image.
Reproduis-la le plus précisément possible.

Contraintes obligatoires :
- Génère uniquement du code ${format.toUpperCase()}
- Utilise Tailwind CSS
- Design responsive mobile-first
- HTML sémantique
- Aucun commentaire
- Aucune explication
- Aucun texte hors code

Retourne UNIQUEMENT le code final.
`;

    // 6. Payload multimodal VALIDE
    const payload = {
      inputs: {
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: prompt },
              {
                type: 'image_url',
                image_url: { url: image }
              }
            ]
          }
        ]
      },
      parameters: {
        max_new_tokens: 2048,
        temperature: 0.2,
        top_p: 0.95
      }
    };

    // 7. Appel Hugging Face
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20000)
    });

    // 8. Gestion erreurs HF
    if (!response.ok) {
      const errorText = await response.text();
      console.error('HF ERROR:', errorText);
      return NextResponse.json(
        { error: errorText },
        { status: response.status }
      );
    }

    const result = await response.json();

    // 9. Extraction du code
    let generatedCode = '';

    if (Array.isArray(result) && result[0]?.generated_text) {
      generatedCode = result[0].generated_text;
    } else if (result.generated_text) {
      generatedCode = result.generated_text;
    } else {
      return NextResponse.json(
        { error: 'Aucun code généré' },
        { status: 500 }
      );
    }

    // 10. Nettoyage minimal
    generatedCode = generatedCode
      .replace(/```[a-zA-Z]*\n?/g, '')
      .replace(/```/g, '')
      .trim();

    // 11. Réponse finale
    return NextResponse.json({
      code: generatedCode
    });

  } catch (error: any) {
    console.error('SERVER ERROR:', error);
    return NextResponse.json(
      { error: error?.message || 'Erreur serveur inconnue' },
      { status: 500 }
    );
  }
}
