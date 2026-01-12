import { UIRoot } from './ui-schema';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB

/**
 * Convertit un fichier image en base64
 */
async function imageToBase64(imageFile: File): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => {
      console.error('❌ Erreur lors de la lecture du fichier:', error);
      reject(new Error('Échec de la lecture du fichier image'));
    };
    reader.readAsDataURL(imageFile);
  });
}

/**
 * Vérifie la taille du fichier image
 */
function validateImageSize(imageFile: File): void {
  if (imageFile.size > MAX_IMAGE_SIZE) {
    throw new Error(
      `L'image est trop volumineuse (${(imageFile.size / 1024 / 1024).toFixed(2)}MB > 5MB)`
    );
  }
}

/**
 * Analyse une image et retourne un arbre UI abstrait
 */
export async function analyzeImage(imageFile: File): Promise<UIRoot> {
  console.log('=== DÉBUT DE L\'ANALYSE ===');
  console.log('Type de fichier:', imageFile.type, 'Taille:', (imageFile.size / 1024).toFixed(2), 'KB');
  
  try {
    // Validation de la taille de l'image
    validateImageSize(imageFile);

    // Conversion de l'image en base64
    console.log('🔄 Conversion de l\'image en base64...');
    const imageBase64 = await imageToBase64(imageFile);
    console.log('✅ Image convertie avec succès');

    // Appel à l'API d'analyse
    console.log('🚀 Envoi de la requête d\'analyse...');
    const startTime = Date.now();
    
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: imageBase64 }),
    });

    const responseTime = (Date.now() - startTime) / 1000;
    console.log(`⏱️ Réponse reçue en ${responseTime.toFixed(2)} secondes`);
    console.log('📥 Statut de la réponse:', response.status, response.statusText);

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      console.error('❌ Erreur API:', error.message || 'Erreur inconnue');
      throw new Error(error.message || 'Erreur lors de l\'analyse de l\'image');
    }

    const result = await response.json();
    
    if (!result.uiTree) {
      throw new Error('Réponse de l\'API invalide: arbre UI manquant');
    }

    console.log('✅ Analyse terminée avec succès');
    return result.uiTree as UIRoot;

  } catch (error) {
    console.error('❌ Erreur dans analyzeImage:', {
      error: error instanceof Error ? error.message : 'Erreur inconnue',
      stack: error instanceof Error ? error.stack : undefined
    });
    throw error;
  } finally {
    console.log('=== FIN DE L\'ANALYSE ===');
  }
}

/**
 * Génère du code à partir d'un arbre UI
 */
export async function generateCode(uiTree: UIRoot, format: 'html' | 'react'): Promise<string> {
  console.log('=== DÉBUT DE LA GÉNÉRATION ===');
  
  try {
    console.log(`🚀 Génération du code ${format}...`);
    const startTime = Date.now();
    
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uiTree, format }),
    });

    const responseTime = (Date.now() - startTime) / 1000;
    console.log(`⏱️ Réponse reçue en ${responseTime.toFixed(2)} secondes`);
    console.log('📥 Statut de la réponse:', response.status, response.statusText);

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      console.error('❌ Erreur API:', error.message || 'Erreur inconnue');
      throw new Error(error.message || 'Erreur lors de la génération du code');
    }

    const result = await response.json();
    
    if (!result.code) {
      throw new Error('Réponse de l\'API invalide: code manquant');
    }

    console.log('✅ Code généré avec succès');
    return result.code;

  } catch (error) {
    console.error('❌ Erreur dans generateCode:', {
      error: error instanceof Error ? error.message : 'Erreur inconnue',
      stack: error instanceof Error ? error.stack : undefined
    });
    throw error;
  } finally {
    console.log('=== FIN DE LA GÉNÉRATION ===');
  }
}