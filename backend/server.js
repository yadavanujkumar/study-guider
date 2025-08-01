const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
app.use(cors());
app.use(express.json());

// Simple in-memory cache: { query: { answer, timestamp } }
const cache = new Map();

// Rate limiter to avoid abuse during development
const limiter = rateLimit({
  windowMs: 1000, // 1 second
  max: 10, // max 10 requests per window per IP
});
app.use(limiter);

// Simulated knowledge base (for now)
const knowledgeBase = {
  'what is react native': 'React Native is a framework for building native apps using React.',
  'how to save a note': 'Use the saveNote function which stores the note in SQLite with a UUID and timestamps.',
};

// Endpoint: query fallback
app.post('/query', async (req, res) => {
  const { query } = req.body;
  if (!query || typeof query !== 'string') {
    return res.status(400).json({ error: 'Missing query string.' });
  }

  const key = query.trim().toLowerCase();

  // Return cached answer if fresh (e.g., TTL 1 hour)
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < 1000 * 60 * 60) {
    return res.json({ answer: cached.answer, source: 'cache' });
  }

  // Lookup in the simulated knowledge base
  let answer = knowledgeBase[key];
  if (!answer) {
    // Fallback generic response - can be replaced with LLM or scraping later
    answer = `Sorry, I don't have a direct answer for "${query}" yet.`;
  }

  // Cache and return
  cache.set(key, { answer, timestamp: Date.now() });
  res.json({ answer, source: 'backend' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Fallback QA backend running on http://localhost:${PORT}`);
});
