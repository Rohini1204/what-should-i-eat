const GEMINI_MODEL = "gemini-1.5-flash";

function buildFallbackResponse(prompt, preferences = {}) {
  const diet = preferences?.diet || "balanced";
  const cuisine = preferences?.cuisine || "flexible";

  return {
    source: "fallback",
    headline: "Smart ideas while AI Chef is offline",
    suggestions: [
      {
        title: "Student Budget Bowl",
        calories: 430,
        whyItFits: `Built for a ${diet} approach with affordable pantry ingredients.`,
        ingredients: ["rice", "eggs", "frozen vegetables", "soy sauce"],
        steps: [
          "Cook rice and quickly stir-fry frozen vegetables.",
          "Top with scrambled or fried eggs.",
          "Finish with soy sauce, chili flakes, and sesame seeds if available."
        ]
      },
      {
        title: "High-Protein Toast Plate",
        calories: 390,
        whyItFits: `A quick ${cuisine}-style meal idea shaped around the prompt: ${prompt}.`,
        ingredients: ["bread", "eggs", "yogurt or cottage cheese", "spinach"],
        steps: [
          "Toast bread and cook eggs the way you like.",
          "Spread yogurt or cottage cheese on toast.",
          "Add eggs and spinach, then season with pepper and herbs."
        ]
      }
    ]
  };
}

function extractJsonBlock(text) {
  const match = text.match(/\{[\s\S]*\}/);
  return match ? match[0] : null;
}

async function generateChefSuggestions(prompt, preferences = {}) {
  if (!process.env.GEMINI_API_KEY) {
    return buildFallbackResponse(prompt, preferences);
  }

  const systemPrompt = `
You are AI Chef for a meal planning app called "What Should I Eat?".
Return only valid JSON with this exact shape:
{
  "source": "gemini",
  "headline": "short title",
  "suggestions": [
    {
      "title": "meal title",
      "calories": 450,
      "whyItFits": "one sentence",
      "ingredients": ["item 1", "item 2"],
      "steps": ["step 1", "step 2", "step 3"]
    }
  ]
}
Generate 3 suggestions max. Keep steps concise and beginner-friendly.
User preferences: ${JSON.stringify(preferences)}.
User prompt: ${prompt}
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: systemPrompt }]
          }
        ]
      })
    }
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Gemini request failed: ${text}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text).join("") || "";
  const jsonText = extractJsonBlock(text);

  if (!jsonText) {
    return buildFallbackResponse(prompt, preferences);
  }

  try {
    return JSON.parse(jsonText);
  } catch (error) {
    return buildFallbackResponse(prompt, preferences);
  }
}

module.exports = { generateChefSuggestions };
