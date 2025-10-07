import express from 'express';
import Article from './Article';
import { adminAuth } from './middleware';

const router = express.Router();

// --- Public Route ---
// GET articles by category
router.get('/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const articles = await Article.find({ category: category });

    if (articles.length === 0) {
      return res.json([]);
    }

    res.json(articles);
  } catch (error) {
    console.error("Error fetching articles:", error);
    res.status(500).json({ message: "Server error while fetching articles" });
  }
});

// --- Admin Routes ---
// CREATE a new article
router.post('/', adminAuth, async (req, res) => {
  try {
    const newArticle = new Article(req.body);
    await newArticle.save();
    res.status(201).json(newArticle);
  } catch (error) {
    console.error("Error creating article:", error);
    res.status(500).json({ message: "Server error while creating article" });
  }
});

// UPDATE an existing article by ID
router.put('/:id', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const updatedArticle = await Article.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedArticle) return res.status(404).json({ message: "Article not found" });
    res.json(updatedArticle);
  } catch (error) {
    res.status(500).json({ message: "Server error while updating article" });
  }
});

// DELETE an article by ID
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const deletedArticle = await Article.findByIdAndDelete(id);
    if (!deletedArticle) return res.status(404).json({ message: "Article not found" });
    res.json({ message: "Article deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error while deleting article" });
  }
});

export default router;