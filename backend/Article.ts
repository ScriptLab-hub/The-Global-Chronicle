import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema({
  headline: { type: String, required: true },
  byline: { type: String, required: true },
  category: { type: String, required: true, index: true },
  summary: { type: String, required: true },
  content: { type: String, required: true },
  isFeatured: { type: Boolean, default: false },
});

const Article = mongoose.model('Article', articleSchema);

export default Article;