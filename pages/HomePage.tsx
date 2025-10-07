import React, { useState, useEffect, useCallback } from 'react';
import { Article } from '../types';
import { fetchArticlesFromDb } from '../services/articleService';
import CategoryNav from '../components/CategoryNav';
import FeaturedArticle from '../components/FeaturedArticle';
import ArticleCard from '../components/ArticleCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ArticleModal from '../components/ArticleModal';

const HomePage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('World News');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const newsCategories = ['World News', 'Technology', 'Sports', 'Business', 'Arts & Culture', 'Science'];

  const fetchArticles = useCallback(async (category: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const fetchedArticles = await fetchArticlesFromDb(category);
      if (fetchedArticles && fetchedArticles.length > 0) {
        setArticles(fetchedArticles);
      } else {
        setError('No articles were found for this category.');
        setArticles([]);
      }
    } catch (err: any) {
      console.error("Error fetching articles from backend:", err);
      setError(err.message || 'Failed to load news from the server. Please ensure the backend is running.');
      setArticles([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles(selectedCategory);
  }, [selectedCategory, fetchArticles]);

  const featuredArticle = articles.find(a => a.isFeatured);
  const otherArticles = articles.filter(a => !a.isFeatured);

  const openArticleModal = (article: Article) => setSelectedArticle(article);
  const closeArticleModal = () => setSelectedArticle(null);

  return (
    <>
      <CategoryNav 
        categories={newsCategories} 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />
      <main className="container mx-auto px-4 py-8">
        {isLoading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="text-center py-20 bg-red-50 border border-red-200 rounded-lg">
            <h2 className="text-2xl font-bold text-red-700">An Error Occurred</h2>
            <p className="text-red-600 mt-2">{error}</p>
          </div>
        ) : (
          <>
            {featuredArticle && <FeaturedArticle article={featuredArticle} onReadMore={openArticleModal} />}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {otherArticles.map((article) => (
                <ArticleCard key={article.headline} article={article} onReadMore={openArticleModal} />
              ))}
            </div>
          </>
        )}
      </main>
      {selectedArticle && <ArticleModal article={selectedArticle} onClose={closeArticleModal} />}
    </>
  );
};

export default HomePage;