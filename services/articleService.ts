import { Article } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

/**
 * Fetches articles from the backend API based on a category.
 * @param category The category of news to fetch.
 * @returns A promise that resolves to an array of articles.
 */
export const fetchArticlesFromDb = async (category: string): Promise<Article[]> => {
  const API_URL = `${API_BASE_URL}/api/articles/${category}`;

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      // If the category is not found (404) or other server error, return an empty array
      console.error(`API Error: ${response.statusText}`);
      return [];
    }
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch articles from backend:", error);
    throw new Error("Could not connect to the news server. Please ensure the backend is running.");
  }
};

/**
 * Creates a new article.
 * @param articleData The data for the new article.
 * @returns A promise that resolves to the created article.
 */
export const createArticle = async (articleData: Omit<Article, 'id'>): Promise<Article> => {
  const API_URL = `${API_BASE_URL}/api/articles`;
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(articleData),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create article.');
    }
    return await response.json();
  } catch (error) {
    console.error("Failed to create article:", error);
    throw error;
  }
};

/**
 * Updates an existing article.
 * @param articleId The ID of the article to update.
 * @param articleData The new data for the article.
 * @returns A promise that resolves to the updated article.
 */
export const updateArticle = async (articleId: string, articleData: Partial<Omit<Article, 'id'>>): Promise<Article> => {
  const API_URL = `${API_BASE_URL}/api/articles/${articleId}`;
  try {
    const response = await fetch(API_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(articleData),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update article.');
    }
    return await response.json();
  } catch (error) {
    console.error("Failed to update article:", error);
    throw error;
  }
};

/**
 * Deletes an article.
 * @param articleId The ID of the article to delete.
 */
export const deleteArticle = async (articleId: string): Promise<void> => {
  const API_URL = `${API_BASE_URL}/api/articles/${articleId}`;
  const response = await fetch(API_URL, { method: 'DELETE' });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to delete article.');
  }
};