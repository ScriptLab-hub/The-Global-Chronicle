
import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onReadMore: (article: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onReadMore }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300 border border-gray-100">
      <img 
        src={`https://picsum.photos/seed/${article.headline}/600/400`} 
        alt={article.headline} 
        className="w-full h-48 object-cover" 
      />
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold font-serif text-gray-900 mb-2">
          {article.headline}
        </h3>
        <p className="text-gray-600 text-xs mb-3">{article.byline}</p>
        <p className="text-gray-700 text-sm flex-grow mb-4">
          {article.summary}
        </p>
        <button
          onClick={() => onReadMore(article)}
          className="mt-auto bg-transparent border border-gray-800 text-gray-800 font-semibold py-2 px-4 rounded-md hover:bg-gray-800 hover:text-white transition-colors duration-300 w-full"
        >
          Read More
        </button>
      </div>
    </div>
  );
};

export default ArticleCard;
