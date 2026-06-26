import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Analyze the mood/sentiment of text and suggest a mood category
 */
export async function analyzeMoodFromText(text: string): Promise<{
  mood: string;
  confidence: number;
  explanation: string;
}> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are a mood analyzer. Given text, determine the mood from these categories:
HAPPY, CHILL, ENERGETIC, SAD, CREATIVE, ANGRY, ROMANTIC, ADVENTUROUS, GRATEFUL, ANXIOUS, INSPIRED, NOSTALGIC.
Respond in JSON format: { "mood": "CATEGORY", "confidence": 0.0-1.0, "explanation": "brief reason" }`,
        },
        { role: "user", content: text },
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
      max_tokens: 100,
    });

    const content = response.choices[0].message.content;
    return content
      ? JSON.parse(content)
      : { mood: "HAPPY", confidence: 0.5, explanation: "Default" };
  } catch (error) {
    console.error("Mood analysis error:", error);
    return { mood: "HAPPY", confidence: 0.5, explanation: "Analysis unavailable" };
  }
}

/**
 * Generate a mood-based insight or fun fact for trending page
 */
export async function generateMoodInsight(
  dominantMood: string,
  moodDistribution: Array<{ mood: string; percentage: number }>
): Promise<string> {
  try {
    const distributionStr = moodDistribution
      .map((m) => `${m.mood}: ${m.percentage}%`)
      .join(", ");

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You generate short, engaging mood insights for a social mood app. Keep it under 2 sentences. Be warm, empathetic, and uplifting. Use emoji sparingly.",
        },
        {
          role: "user",
          content: `The world's dominant mood right now is ${dominantMood}. Distribution: ${distributionStr}. Generate an engaging insight about this.`,
        },
      ],
      temperature: 0.8,
      max_tokens: 100,
    });

    return (
      response.choices[0].message.content ||
      "The world is vibrating with energy today! ✨"
    );
  } catch (error) {
    console.error("Insight generation error:", error);
    return "The world is vibrating with energy today! ✨";
  }
}

/**
 * Find vibe matches — users with similar mood patterns
 */
export async function generateMatchReason(
  user1Moods: string[],
  user2Moods: string[],
  sharedMood: string
): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Generate a brief, warm one-line explanation of why two people matched on a mood sharing app. Be creative and human. Example: 'You both ride the creative wave at the same time 🎨'",
        },
        {
          role: "user",
          content: `User 1 recent moods: ${user1Moods.join(", ")}. User 2 recent moods: ${user2Moods.join(", ")}. They matched on: ${sharedMood}.`,
        },
      ],
      temperature: 0.9,
      max_tokens: 50,
    });

    return response.choices[0].message.content || `Matched on ${sharedMood} vibes!`;
  } catch (error) {
    console.error("Match reason error:", error);
    return `Matched on ${sharedMood} vibes! ✨`;
  }
}
