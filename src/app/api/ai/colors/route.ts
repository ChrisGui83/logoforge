import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { businessName, industry, description, mood, targetAudience } = await request.json();

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'user',
            content: `Create 4 distinct color palettes for this brand:

Business: ${businessName}
Industry: ${industry}
Description: ${description || 'Not specified'}
Mood: ${mood?.join(', ') || 'Professional'}
Target Audience: ${targetAudience || 'General'}

Color Psychology Reference:
- Blue (#0066CC, #1E40AF): Trust, stability - tech, finance, healthcare
- Green (#10B981, #059669): Growth, nature - eco, wellness, finance
- Red (#DC2626, #EF4444): Energy, passion - food, entertainment
- Orange (#F97316, #EA580C): Creativity, warmth - youth, creative
- Purple (#7C3AED, #8B5CF6): Luxury, creativity - beauty, premium
- Teal (#0D9488, #14B8A6): Modern, fresh - tech, health
- Indigo (#4F46E5, #6366F1): Professional, innovative - tech, corporate

Create 4 palettes:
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
      "reasoning": "One-line description of the vibe"
    }
  ]
}`,
          },
        ],
        temperature: 0.8,
        max_tokens: 600,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      throw new Error('OpenAI API error');
    }

    const data = await response.json();
    const content = JSON.parse(data.choices[0].message.content);

    return NextResponse.json(content);
  } catch (error) {
    console.error('Color generation error:', error);
    return NextResponse.json({
      palettes: [
        {
          primary: '#4F46E5',
          secondary: '#818CF8',
          accent: '#F59E0B',
          background: '#ffffff',
          text: '#1a1a1a',
          reasoning: 'Professional indigo with warm accent',
        },
        {
          primary: '#0D9488',
          secondary: '#2DD4BF',
          accent: '#EC4899',
          background: '#ffffff',
          text: '#1a1a1a',
          reasoning: 'Modern teal with vibrant pop',
        },
        {
          primary: '#EA580C',
          secondary: '#FBBF24',
          accent: '#7C3AED',
          background: '#ffffff',
          text: '#1a1a1a',
          reasoning: 'Warm and energetic orange',
        },
        {
          primary: '#1E293B',
          secondary: '#475569',
          accent: '#D4AF37',
          background: '#ffffff',
          text: '#1a1a1a',
          reasoning: 'Sophisticated dark with gold',
        },
      ],
    });
  }
}
