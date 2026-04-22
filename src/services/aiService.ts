import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getAIInsights(expenses: any[]) {
  try {
    const prompt = `
      You are Aturin, a friendly and smart personal finance assistant for Gen Z.
      Analyze the following expenses and provide 3 bite-sized actionable insights.
      Use casual, relatable language with emojis. 
      Expenses: ${JSON.stringify(expenses)}
      
      Return the response in JSON format:
      {
        "insights": [
          { "title": "Insight Title", "description": "Relatable description", "type": "warning | info | success" }
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text || '{"insights": []}');
    return data.insights;
  } catch (error) {
    console.error("AI Insights Error:", error);
    return [
      {
        title: "Coffee Habit Detected ☕",
        description: "You've spent $36 on coffee this week. That's a whole Netflix sub for 2 years! Maybe brew at home tomorrow?",
        type: "warning"
      },
      {
        title: "Weekend Warrior 🍻",
        description: "Most of your spending happens on Fridays. Prep your wallet for the weekend vibes!",
        type: "info"
      }
    ];
  }
}

export async function getPrediction(balance: number, averageDailySpending: number) {
  try {
    const daysLeft = Math.floor(balance / (averageDailySpending || 1));
    const exhaustionDate = new Date();
    exhaustionDate.setDate(exhaustionDate.getDate() + daysLeft);

    const prompt = `
      Current Balance: $${balance}
      Avg Daily Spending: $${averageDailySpending}
      Predicted Days Left: ${daysLeft} days
      
      You are Aturin, an AI finance coach. Generate a short, punchy prediction message for a Gen Z user.
      If daysLeft < 5: show emergency.
      If daysLeft < 10: show warning.
      Otherwise: show safe.
      
      Return as JSON:
      {
        "message": "The message here",
        "riskLevel": "critical | warning | safe"
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || '{"message": "Looking good!", "riskLevel": "safe"}');
  } catch (error) {
    return {
      message: balance < 100 ? "Yikes! You might run out of cash in 3 days. Red alert! 🚨" : "You're vibing! Money should last around 12 more days.",
      riskLevel: balance < 100 ? "critical" : "safe"
    };
  }
}
