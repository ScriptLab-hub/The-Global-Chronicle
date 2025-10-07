
import React from 'react';
import { Article } from '../types';

interface FeaturedArticleProps {
  article: Article;
  onReadMore: (article: Article) => void;
}

const FeaturedArticle: React.FC<FeaturedArticleProps> = ({ article, onReadMore }) => {
  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg grid grid-cols-1 lg:grid-cols-2 gap-8 items-center border border-gray-200">
      <div className="order-2 lg:order-1">
        <span className="inline-block bg-red-600 text-white text-xs font-bold uppercase px-3 py-1 rounded-full mb-4">
          Featured Story
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-gray-900 mb-3 leading-tight">
          {article.headline}
        </h2>
        <p className="text-gray-600 text-sm mb-4">{article.byline}</p>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          {article.summary}
        </p>
        <button
          onClick={() => onReadMore(article)}
          className="bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-900 transition-colors duration-300 shadow-md"
        >
          Read Full Story
        </button>
      </div>
      <div className="order-1 lg:order-2">
        <img
          src={`https://picsum.photos/seed/${article.headline}/800/600`}
          alt={article.headline}
          className="rounded-lg object-cover w-full h-full max-h-96 shadow-md"
        />
      </div>
    </div>
  );
};

export default FeaturedArticle;
