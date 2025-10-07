import React, { useState, useEffect, useCallback } from 'react';
import { Article } from '../types';
import { fetchArticlesFromDb, deleteArticle, createArticle, updateArticle } from '../services/articleService';
import LoadingSpinner from '../components/LoadingSpinner'; // This path is correct
import ArticleForm from '../components/ArticleForm';

const AdminPage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);

  const loadArticles = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Fetch all articles. Assumes the service/backend supports fetching all articles
      // by passing an empty string or a specific keyword like 'all'.
      const allArticles = await fetchArticlesFromDb('');
      setArticles(allArticles);
    } catch (err: any) {
      setError('Failed to load articles. ' + err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setIsFormVisible(true);
  };

  const handleCreateNew = () => {
    setEditingArticle(null);
    setIsFormVisible(true);
  };

  const handleDelete = async (articleId: string) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        await deleteArticle(articleId);
        // Refresh articles list after deletion
        loadArticles();
      } catch (err: any) {
        setError('Failed to delete article. ' + err.message);
      }
    }
  };

  const handleFormClose = () => {
    setIsFormVisible(false);
    setEditingArticle(null);
    // Refresh articles to see changes
    loadArticles();
  };

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen"><LoadingSpinner /></div>;
  }

  if (error) {
    return <div className="text-center py-20 text-red-600">{error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold font-serif">Admin Dashboard</h1>
        <button onClick={handleCreateNew} className="bg-sky-500 text-white font-bold py-2 px-4 rounded-md hover:bg-sky-600 transition">
          + Create New Article
        </button>
      </div>

      {isFormVisible && (
        <ArticleForm article={editingArticle} onClose={handleFormClose} />
      )}

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="min-w-full leading-normal">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold uppercase tracking-wider">Headline</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold uppercase tracking-wider">Category</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold uppercase tracking-wider">Featured</th>
              <th className="px-5 py-3 border-b-2 border-gray-200 text-left text-xs font-semibold uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article) => (
              <tr key={article.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-5 py-4 text-sm">{article.headline}</td>
                <td className="px-5 py-4 text-sm">{article.category}</td>
                <td className="px-5 py-4 text-sm">{article.isFeatured ? 'Yes' : 'No'}</td>
                <td className="px-5 py-4 text-sm flex gap-2">
                  <button onClick={() => handleEdit(article)} className="text-indigo-600 hover:text-indigo-900 font-semibold">Edit</button>
                  <button onClick={() => handleDelete(article.id)} className="text-red-600 hover:text-red-900 font-semibold">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPage;