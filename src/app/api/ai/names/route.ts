import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { concept, industry, keywords } = await request.json();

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
            content: `Generate 5 creative and memorable business name suggestions.

Concept/Description: ${concept}
Industry: ${industry || 'General'}
Keywords: ${keywords?.join(', ') || 'none specified'}

Requirements:
- Names should be unique and brandable
- Easy to spell and pronounce
- Mix of styles (creative wordplay, compound words, invented names)
- Consider domain availability

Respond in JSON:
{
  "suggestions": [
    { "name": "NameHere", "reasoning": "Brief explanation", "available": true }
  ]
}`,
          },
        ],
        temperature: 0.9,
        max_tokens: 500,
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
    console.error('Name generation error:', error);
    // Fallback suggestions
    return NextResponse.json({
      suggestions: [
        { name: 'BrandSpark', reasoning: 'Energetic and creative', available: true },
        { name: 'Novella', reasoning: 'Fresh and story-driven', available: true },
        { name: 'PulsePoint', reasoning: 'Dynamic and connected', available: true },
        { name: 'Zenith Co', reasoning: 'Peak performance', available: true },
        { name: 'Luminary', reasoning: 'Shining and leading', available: true },
      ],
    });
  }
}
