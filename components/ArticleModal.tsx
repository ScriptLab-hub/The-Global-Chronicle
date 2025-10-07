
import React, { useEffect } from 'react';
import { Article } from '../types';
import CloseIcon from './icons/CloseIcon';

interface ArticleModalProps {
  article: Article;
  onClose: () => void;
}

const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const paragraphs = article.content.split('\n').filter(p => p.trim() !== '');

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col relative animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-200">
           <h2 className="text-3xl font-bold font-serif text-gray-900">{article.headline}</h2>
           <p className="text-sm text-gray-500 mt-2">{article.byline} &bull; {article.category}</p>
        </div>
        <div className="p-6 flex-grow overflow-y-auto">
          <div className="prose max-w-none text-gray-800 leading-relaxed">
            {paragraphs.map((p, index) => <p key={index} className="mb-4">{p}</p>)}
          </div>
        </div>
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors"
          aria-label="Close article"
        >
         <CloseIcon />
        </button>
      </div>
    </div>
  );
};

export default ArticleModal;
