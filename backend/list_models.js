import { GoogleGenAI } from '@google/genai';
import 'dotenv/config';
import * as fs from 'fs';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function run() {
  try {
    const response = await ai.models.list();
    fs.writeFileSync('models_output.json', JSON.stringify(response, null, 2));
    console.log('Output saved to models_output.json');
  } catch (error) {
    console.error('Error listing models:', error);
  }
}

run();
