
import { GoogleGenAI, Type } from "@google/genai";
import { Article } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const articleSchema = {
  type: Type.OBJECT,
  properties: {
    headline: {
      type: Type.STRING,
      description: "A compelling, clear, and concise headline for the news article.",
    },
    byline: {
      type: Type.STRING,
      description: "The author's name and title, e.g., 'By Alex Rivera, Technology Correspondent'.",
    },
    category: {
      type: Type.STRING,
      description: "The category of the news article provided in the prompt.",
    },
    summary: {
      type: Type.STRING,
      description: "A brief 2-3 sentence summary of the article's main points.",
    },
    content: {
      type: Type.STRING,
      description: "The full content of the article, typically 4-6 paragraphs long, written in a professional journalistic style.",
    },
    isFeatured: {
      type: Type.BOOLEAN,
      description: "A boolean flag indicating if this is the main, featured article."
    }
  },
  required: ['headline', 'byline', 'category', 'summary', 'content', 'isFeatured']
};


export const generateNewsArticles = async (category: string): Promise<Article[]> => {
  const prompt = `
    Act as an expert journalist for a prestigious international newspaper called "The Global Chronicle". 
    Generate a set of 5 fictional but plausible and high-quality news articles based on the category: "${category}".
    The articles should be well-written, engaging, objective, and in a classic journalistic style.

    One of these articles must be designated as the 'featured' article, which should be more in-depth and significant.
    Ensure that exactly one article in the entire array has the 'isFeatured' property set to true. All other articles must have it set to false.

    Please return the output as a JSON array of article objects that strictly adheres to the provided schema. Do not include any markdown formatting like \`\`\`json.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: articleSchema
        },
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    const articles: Article[] = JSON.parse(jsonText);
    
    // Fallback: if Gemini fails to set exactly one featured article, do it manually.
    let featuredExists = articles.some(a => a.isFeatured);
    if (!featuredExists && articles.length > 0) {
        articles.forEach((a, i) => a.isFeatured = (i === 0));
    } else if (articles.filter(a => a.isFeatured).length > 1) {
        let firstFeaturedFound = false;
        articles.forEach(a => {
            if (a.isFeatured && !firstFeaturedFound) {
                firstFeaturedFound = true;
            } else {
                a.isFeatured = false;
            }
        });
    }

    return articles;
  } catch (error) {
    console.error("Error generating news articles:", error);
    throw new Error("Failed to generate articles from Gemini API.");
  }
};
