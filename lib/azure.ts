import axios from 'axios';

const AZURE_KEY = process.env.AZURE_OPENAI_API_KEY;
const AZURE_ENDPOINT = process.env.AZURE_OPENAI_ENDPOINT;
const AZURE_DEPLOYMENT = process.env.AZURE_OPENAI_CHAT_DEPLOYMENT;
const AZURE_VERSION = process.env.AZURE_OPENAI_API_VERSION;

export const classifyRisk = async (text: string) => {
  try {
    const response = await axios.post(
      `${AZURE_ENDPOINT}/openai/deployments/${AZURE_DEPLOYMENT}/chat/completions?api-version=${AZURE_VERSION}`,
      {
        messages: [
          {
            role: "system",
            content: "You are a logistics risk analyst. Classify if a news snippet describes a Biosecurity Hold, Regulatory Hold, or general Logistics issue. Return JSON format: { type: 'Biosecurity' | 'Regulatory' | 'Other', risk_level: 'High' | 'Medium' | 'Low', cause: string }"
          },
          {
            role: "user",
            content: `Analyze this news: ${text}`
          }
        ],
        temperature: 0.1,
        response_format: { type: "json_object" }
      },
      {
        headers: {
          'api-key': AZURE_KEY,
          'Content-Type': 'application/json'
        }
      }
    );

    return JSON.parse(response.data.choices[0].message.content);
  } catch (error) {
    console.error('Azure classification error:', error);
    return null;
  }
};
