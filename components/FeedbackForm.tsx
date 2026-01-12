import { useState } from 'react';
import { ThumbsUp, ThumbsDown, X, Send } from 'lucide-react';

type FeedbackType = 'positive' | 'negative' | null;

export default function FeedbackForm({ 
  onClose, 
  onFeedbackSubmit 
}: { 
  onClose: () => void,
  onFeedbackSubmit: (feedback: { type: FeedbackType, comment: string }) => void 
}) {
  const [feedbackType, setFeedbackType] = useState<FeedbackType>(null);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackType) return;
    
    setIsSubmitting(true);
    
    try {
      // Envoyer le feedback à votre backend
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: feedbackType,
          comment,
          timestamp: new Date().toISOString(),
          // Ajoutez d'autres métadonnées utiles
        })
      });
      
      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 1500);
      
      // Appeler la fonction de rappel avec les données du feedback
      onFeedbackSubmit({ type: feedbackType, comment });
      
    } catch (error) {
      console.error('Erreur lors de l\'envoi du feedback:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="p-4 bg-green-50 rounded-lg border border-green-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-green-800">Merci pour votre retour !</h3>
          <button
            onClick={onClose}
            className="text-green-600 hover:text-green-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="text-sm text-green-700">
          Votre avis nous aide à améliorer notre service.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-900">Aidez-nous à nous améliorer</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-1 text-xs text-gray-500">
          Ce code répond-il à vos attentes ?
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-4">
        <div className="flex space-x-4 mb-4">
          <button
            type="button"
            onClick={() => setFeedbackType('positive')}
            className={`flex-1 flex items-center justify-center px-4 py-2 rounded-md border ${
              feedbackType === 'positive'
                ? 'bg-green-50 border-green-500 text-green-700'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ThumbsUp className={`h-4 w-4 mr-2 ${feedbackType === 'positive' ? 'text-green-500' : 'text-gray-400'}`} />
            Oui, c'est parfait
          </button>
          <button
            type="button"
            onClick={() => setFeedbackType('negative')}
            className={`flex-1 flex items-center justify-center px-4 py-2 rounded-md border ${
              feedbackType === 'negative'
                ? 'bg-red-50 border-red-500 text-red-700'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ThumbsDown className={`h-4 w-4 mr-2 ${feedbackType === 'negative' ? 'text-red-500' : 'text-gray-400'}`} />
            Peut mieux faire
          </button>
        </div>

        {feedbackType && (
          <div className="mt-4">
            <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-1">
              {feedbackType === 'positive' ? 'Que vous a plu ?' : 'Comment pourrions-nous faire mieux ?'}
            </label>
            <textarea
              id="comment"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
              placeholder="Vos commentaires nous aident à améliorer notre service..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>
        )}

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="mr-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-500"
            disabled={isSubmitting}
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={!feedbackType || isSubmitting}
            className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
              !feedbackType || isSubmitting
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500'
            }`}
          >
            {isSubmitting ? 'Envoi en cours...' : 'Envoyer mon avis'}
            {!isSubmitting && <Send className="ml-2 h-4 w-4" />}
          </button>
        </div>
      </form>
    </div>
  );
}
