/* global process */

import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;
const GROQ_API_KEY = process.env.VITE_GROQ_API_KEY;

app.use(cors());
app.use(express.json());

app.post('/api/groq', async (req, res) => {
  if (!GROQ_API_KEY || GROQ_API_KEY === 'your_groq_api_key_here') {
    return res.status(400).json({
      error: 'GROQ_API_KEY not configured. Set VITE_GROQ_API_KEY environment variable.',
    });
  }

  try {
    const response = await fetch(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(req.body),
      }
    );

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    console.error('Groq proxy error:', err);
    res.status(500).json({ error: 'Failed to reach Groq API' });
  }
});

app.listen(PORT, () => {
  console.log(`CekNarasi API proxy running on http://localhost:${PORT}`);
});
