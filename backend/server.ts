import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './auth';
import articleRoutes from './articles';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allow requests from our frontend
app.use(express.json()); // To parse JSON bodies

// --- MongoDB Connection ---
const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  throw new Error("MONGO_URI is not defined in the .env file");
}

// A simple route to check if the server is running
app.get('/', (req, res) => {
    res.send('The Global Chronicle Backend is running!');
});

// --- API Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/articles', articleRoutes);

// --- Start Server after DB Connection ---
const startServer = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("MongoDB connected successfully.");
    
    app.listen(PORT, () => {
      console.log(`Backend server is running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1); // Exit process with failure
  }
};

startServer();
/* 
  Seed function - Run this once to populate your database
  You can uncomment this, run the server once, and then comment it back.
*/
// import data from '../db.json';

// const seedDatabase = async () => {
//   await Article.deleteMany({});
//   const allArticles = Object.values(data.articles).flat();
//   await Article.insertMany(allArticles);
//   console.log("Database has been seeded!");
// };
// seedDatabase();
