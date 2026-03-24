import { Handler } from '@netlify/functions';

interface RaceData {
  teamName: string;
  driverNames: string;
  series: string;
  eventName: string;
  trackName: string;
  raceResult: string;
  sponsors: string;
  teamColors: string;
  notes: string;
}

interface GeneratedContent {
  instagram: string;
  tiktok: string;
  facebook: string;
  linkedin: string;
  twitter: string;
  email: string;
  blog: string;
}

const generateContentWithAI = async (raceData: RaceData): Promise<GeneratedContent> => {
  const apiKey = process.env.OPENAI_API_KEY;
  const baseUrl = process.env.OPENAI_API_BASE_URL || 'https://api.openai.com/v1';

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY environment variable is not set');
  }

  const sponsors = raceData.sponsors
    ? raceData.sponsors.split(',').map(s => s.trim()).slice(0, 3)
    : ['Sponsor'];

  const systemPrompt = `You are a professional motorsport social media content strategist. Your task is to generate sponsor-optimized content for racing teams. Every piece of content must naturally integrate sponsor mentions and tags while maintaining authenticity and professionalism.

Guidelines:
- Keep content authentic and racing-focused
- Naturally integrate sponsor mentions without being promotional
- Use platform-specific formatting and tone
- Vary content themes across the week
- Include relevant hashtags and mentions
- Professional tone befitting high-level motorsport
- No overuse of hyperbole or AI-sounding language
- Be concise and impactful`;

  const userPrompt = `Generate 7 days of sponsor-optimized social media content for this racing team:

Team: ${raceData.teamName}
Drivers: ${raceData.driverNames}
Series: ${raceData.series}
Event: ${raceData.eventName}
Track: ${raceData.trackName}
Result: ${raceData.raceResult}
Sponsors: ${sponsors.join(', ')}
Team Colors: ${raceData.teamColors || 'Not specified'}
Additional Notes: ${raceData.notes || 'None'}

Generate content for these 7 platforms. Return ONLY valid JSON with no markdown formatting:

{
  "instagram": "Instagram caption with hashtags and sponsor mentions",
  "tiktok": "TikTok video script with scene descriptions",
  "facebook": "Facebook post with sponsor integration",
  "linkedin": "LinkedIn professional post about motorsport marketing",
  "twitter": "Twitter/X post with hashtags",
  "email": "Email newsletter format",
  "blog": "Blog post outline with sections"
}

Each piece must naturally feature the sponsors: ${sponsors.join(', ')}`;

  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: userPrompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`OpenAI API error: ${error.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No content generated from API');
    }

    // Parse the JSON response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Could not parse JSON from API response');
    }

    const generatedContent: GeneratedContent = JSON.parse(jsonMatch[0]);
    return generatedContent;
  } catch (error) {
    console.error('Content generation error:', error);
    throw error;
  }
};

const handler: Handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const raceData: RaceData = JSON.parse(event.body || '{}');

    // Validate required fields
    if (!raceData.teamName || !raceData.driverNames || !raceData.eventName) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          error: 'Missing required fields: teamName, driverNames, eventName',
        }),
      };
    }

    const generatedContent = await generateContentWithAI(raceData);

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify(generatedContent),
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error instanceof Error ? error.message : 'Internal server error',
      }),
    };
  }
};

export { handler };
