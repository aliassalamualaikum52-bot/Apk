import express, { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Gemini AI Director Route
app.post('/api/ai/director', async (req: Request, res: Response) => {
  try {
    const { action, prompt, sceneContext } = req.body;

    let systemInstruction = `You are an expert Bengali Film Director, Screenwriter, and AI Video Cinematographer specializing in intense emotional 5-minute drama short films.
The story revolves around:
- A sincere, humble young man (আবির / Abir) who loved a girl (তানিয়া / Taniya) selflessly.
- Taniya overlooked his genuine love and fell for an attractive, deceitful man (রিয়াদ / Riyad) who was only exploiting her money.
- Riyad betrays and dumps Taniya once her financial utility ends.
- Abir recovers, moves on with dignity, builds a respectable life, and marries a loving woman (রুহি / Ruhi).
- In the final climax, Taniya experiences overwhelming regret, watching Abir happy from afar while grappling with her devastating choice.

Always provide responses in rich, poetic, emotional Bengali where appropriate, along with professional English camera directions and AI video generator prompts.`;

    let userPrompt = '';

    if (action === 'polish_dialogue') {
      userPrompt = `Please enhance and polish this scene dialogue for maximum emotional resonance and dramatic punch in Bengali.
Scene Context: ${sceneContext || ''}
User input / Current dialogue: ${prompt}

Output format:
1. পরিমার্জিত সংলাপ (Polished Bengali Dialogue with actor emotion cue)
2. ব্যাকগ্রাউন্ড সাউন্ড ও ভয়েসওভার নির্দেশনা (Audio/BGM cue)
3. ডিরেক্টরের টিপস (Acting & delivery advice)`;
    } else if (action === 'generate_prompts') {
      userPrompt = `Generate cinematic AI video prompts (for Runway Gen-3 Alpha, Kling AI, Luma Dream Machine, Sora) for this scene:
Scene details: ${prompt}

Provide 3 distinct photorealistic prompts formatted with:
- Camera shot (e.g., Extreme Close-up on tearful eye, slow zoom out, 35mm lens, f/1.8 anamorphic bokeh)
- Lighting & Atmosphere (Cinematic rainy neon reflections / golden hour melancholic twilight)
- Subject action & emotion
- Pacing & FPS (24fps, film grain)`;
    } else if (action === 'voiceover_monologue') {
      userPrompt = `Write an intensely emotional Bengali voiceover monologue (বাংলা মনোলগ / স্বগতোক্তি) for Taniya's ultimate regret scene.
It should depict:
- The pain of realizing she sacrificed pure diamond for shiny glass
- Seeing Abir married and joyful with his new wife
- The crushing sorrow in her heart, standing in the rain or outside the wedding hall.
User custom instructions: ${prompt || 'Heartbreaking and soul-stirring'}`;
    } else {
      userPrompt = `User question or film request: ${prompt}\nCurrent scene context: ${sceneContext || 'General 5-minute short film'}`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    res.json({ success: true, text: response.text });
  } catch (error: any) {
    console.error('Error generating director content:', error);
    res.status(500).json({
      success: false,
      error: error?.message || 'Failed to generate screenplay assistance',
    });
  }
});

// Setup Vite in Dev or serve static in Prod
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`Director Studio Server listening on http://localhost:${PORT}`);
  });
}

startServer();
