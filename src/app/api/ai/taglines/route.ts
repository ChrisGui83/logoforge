import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { businessName, industry, description, mood } = await request.json();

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
            content: `Generate 5 catchy taglines for this business:

Business Name: ${businessName}
Industry: ${industry}
Description: ${description || 'Not specified'}
Desired Mood: ${mood?.join(', ') || 'Professional'}

Requirements:
- Memorable and concise (3-7 words)
- Match the brand personality
- Variety: aspirational, descriptive, clever, emotional

Respond in JSON:
{
  "suggestions": [
    { "tagline": "Your tagline here", "tone": "The mood it conveys" }
  ]
}`,
          },
        ],
        temperature: 0.9,
        max_tokens: 400,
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
    console.error('Tagline generation error:', error);
    return NextResponse.json({
      suggestions: [
        { tagline: 'Innovation starts here', tone: 'Aspirational' },
        { tagline: 'Built for tomorrow', tone: 'Forward-thinking' },
        { tagline: 'Excellence, delivered', tone: 'Professional' },
        { tagline: 'Your success, our mission', tone: 'Customer-focused' },
        { tagline: 'Where ideas take flight', tone: 'Creative' },
      ],
    });
  }
}
