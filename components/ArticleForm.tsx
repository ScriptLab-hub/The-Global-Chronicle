import React, { useState, useEffect } from 'react';
import { Article } from '../types';
import { createArticle, updateArticle } from '../services/articleService';

interface ArticleFormProps {
  article: Article | null;
  onClose: () => void;
}

const ArticleForm: React.FC<ArticleFormProps> = ({ article, onClose }) => {
  const [formData, setFormData] = useState({
    headline: '',
    content: '',
    category: 'World News',
    imageUrl: '',
    isFeatured: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const newsCategories = ['World News', 'Technology', 'Sports', 'Business', 'Arts & Culture', 'Science'];

  useEffect(() => {
    if (article) {
      setFormData({
        headline: article.headline,
        content: article.content,
        category: article.category,
        imageUrl: article.imageUrl,
        isFeatured: article.isFeatured,
      });
    }
  }, [article]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      if (article) {
        // Update existing article
        await updateArticle(article.id, formData);
      } else {
        // Create new article
        await createArticle(formData);
      }
      onClose(); // Close form on success
    } catch (err: any) {
      setError(err.message || 'An error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg mb-8 border border-gray-200">
      <h2 className="text-2xl font-bold mb-6">{article ? 'Edit Article' : 'Create New Article'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input name="headline" value={formData.headline} onChange={handleChange} placeholder="Headline" className="p-2 border rounded w-full" required />
          <select name="category" value={formData.category} onChange={handleChange} className="p-2 border rounded w-full">
            {newsCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <textarea name="content" value={formData.content} onChange={handleChange} placeholder="Article content..." className="p-2 border rounded w-full mt-4 h-40" required />
        <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="Image URL" className="p-2 border rounded w-full mt-4" required />
        <div className="mt-4 flex items-center">
          <input type="checkbox" id="isFeatured" name="isFeatured" checked={formData.isFeatured} onChange={handleChange} className="h-4 w-4" />
          <label htmlFor="isFeatured" className="ml-2 text-gray-700">Mark as Featured Article</label>
        </div>
        {error && <p className="text-red-500 mt-4">{error}</p>}
        <div className="flex justify-end gap-4 mt-6">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Cancel</button>
          <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900 disabled:bg-gray-400">
            {isSubmitting ? 'Saving...' : (article ? 'Update Article' : 'Create Article')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ArticleForm;