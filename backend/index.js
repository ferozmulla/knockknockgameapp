import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const CONTENT_SAFETY_INSTRUCTIONS = `
The joke must be appropriate for children ages 5-12.
Exclude references to:
- Race, ethnicity, or cultural stereotypes
- Gender-based content
- Religious references
- Violence or aggressive behavior
- War or conflict
- Guns or weapons
- Sexual content
- Drugs or substance abuse
- Physical, emotional, or verbal abuse
- Scary or frightening themes
Use simple, child-friendly language. Focus on wordplay, puns, and silly scenarios.
`;

const JSON_INSTRUCTION = `
Return the response as a JSON object with the following structure:
{
  "joke": "The knock knock joke text here",
  "emojis": "Relevant emojis here"
}
`;

app.post('/api/jokes/generate', async (req, res) => {
    const { keyword } = req.body;
    if (!keyword) {
        return res.status(400).json({ error: 'Keyword is required' });
    }
    if (keyword.trim().split(/\s+/).length > 1) {
         return res.status(400).json({ error: 'Single word keyword only' });
    }

    try {
        const prompt = `Generate a kid-friendly knock knock joke using the keyword: "${keyword}".
        ${CONTENT_SAFETY_INSTRUCTIONS}
        ${JSON_INSTRUCTION}`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
            }
        });

        const jokeData = JSON.parse(response.text);
        res.json(jokeData);
    } catch (error) {
        console.error('Error generating joke:', error);
        res.status(500).json({ error: 'Failed to generate joke' });
    }
});

app.post('/api/jokes/random', async (req, res) => {
    try {
        const prompt = `Generate a random kid-friendly knock knock joke.
        ${CONTENT_SAFETY_INSTRUCTIONS}
        ${JSON_INSTRUCTION}`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
            }
        });

        const jokeData = JSON.parse(response.text);
        res.json(jokeData);
    } catch (error) {
        console.error('Error generating random joke:', error);
        res.status(500).json({ error: 'Failed to generate joke' });
    }
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, '../frontend/dist')));

app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
