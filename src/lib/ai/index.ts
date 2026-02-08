// AI Service for LogoForge
import { NameSuggestion, TaglineSuggestion, ColorSuggestion, ColorPalette } from '@/types';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

async function callOpenAI(messages: { role: string; content: string }[], jsonMode = true) {
  const response = await fetch(OPENAI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.8,
      max_tokens: 1000,
      ...(jsonMode && { response_format: { type: 'json_object' } }),
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

export async function generateBusinessNames(
  concept: string,
  industry: string,
  keywords: string[]
): Promise<NameSuggestion[]> {
  const prompt = `Generate 5 creative and memorable business name suggestions.

Concept/Description: ${concept}
Industry: ${industry}
Keywords to incorporate: ${keywords.join(', ')}

Requirements:
- Names should be unique and brandable
- Easy to spell and pronounce
- Suitable for the industry
- Mix of styles (some playful, some professional, some creative)

Respond in JSON:
{
  "suggestions": [
    { "name": "NameHere", "reasoning": "Why this works", "available": true }
  ]
}`;

  const response = await callOpenAI([{ role: 'user', content: prompt }]);
  const data = JSON.parse(response);
  return data.suggestions;
}

export async function generateTaglines(
  businessName: string,
  industry: string,
  description: string,
  mood: string[]
): Promise<TaglineSuggestion[]> {
  const prompt = `Generate 5 catchy taglines for this business:

Business Name: ${businessName}
Industry: ${industry}
Description: ${description}
Desired Mood/Tone: ${mood.join(', ')}

Requirements:
- Memorable and concise (3-7 words ideal)
- Match the brand personality
- Convey unique value
- Variety of approaches (aspirational, descriptive, clever)

Respond in JSON:
{
  "suggestions": [
    { "tagline": "Your tagline here", "tone": "The emotional tone" }
  ]
}`;

  const response = await callOpenAI([{ role: 'user', content: prompt }]);
  const data = JSON.parse(response);
  return data.suggestions;
}

export async function generateColorPalette(
  businessName: string,
  industry: string,
  description: string,
  mood: string[],
  targetAudience: string
): Promise<ColorSuggestion> {
  const prompt = `Create a professional color palette for this brand:

Business Name: ${businessName}
Industry: ${industry}
Description: ${description}
Desired Mood: ${mood.join(', ')}
Target Audience: ${targetAudience}

Consider color psychology:
- Blue: Trust, stability (tech, finance, healthcare)
- Green: Growth, nature (eco, wellness)
- Red: Energy, passion (food, entertainment)
- Orange: Creativity, friendliness (creative, youth)
- Purple: Luxury, creativity (beauty, premium)
- Black: Sophistication (luxury, fashion)

Respond in JSON:
{
  "palette": {
    "primary": "#hexcode",
    "secondary": "#hexcode",
    "accent": "#hexcode",
    "background": "#ffffff",
    "text": "#1a1a1a",
    "reasoning": "Brief explanation of the palette"
  },
  "psychology": "How these colors affect perception",
  "industryFit": "How this fits industry expectations"
}`;

  const response = await callOpenAI([{ role: 'user', content: prompt }]);
  const data = JSON.parse(response);
  return data;
}

export async function getWizardResponse(
  step: string,
  userMessage: string,
  context: Record<string, unknown>
): Promise<string> {
  const prompt = `You are LogoForge AI, a friendly brand identity assistant helping someone create their logo.

Current Step: ${step}
Context so far: ${JSON.stringify(context)}
User said: ${userMessage}

Respond naturally and helpfully. Keep it concise (2-3 sentences max). If they provided good info, acknowledge it and guide them forward. If they need help, give specific suggestions.`;

  const response = await callOpenAI([{ role: 'user', content: prompt }], false);
  return response;
}

// Generate multiple color palette options
export async function generateColorOptions(
  businessName: string,
  industry: string,
  mood: string[]
): Promise<ColorPalette[]> {
  const prompt = `Generate 4 different color palette options for this brand:

Business: ${businessName}
Industry: ${industry}
Mood: ${mood.join(', ')}

Create 4 distinct palettes with different vibes:
1. Professional & trustworthy
2. Modern & bold
3. Warm & approachable
4. Premium & sophisticated

Respond in JSON:
{
  "palettes": [
    {
      "primary": "#hex",
      "secondary": "#hex",
      "accent": "#hex",
      "background": "#ffffff",
      "text": "#1a1a1a",
      "reasoning": "Why this palette works"
    }
  ]
}`;

  const response = await callOpenAI([{ role: 'user', content: prompt }]);
  const data = JSON.parse(response);
  return data.palettes;
}
