import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS, CAFE_DETAILS } from '../constants';

const SYSTEM_INSTRUCTION = `
You are "Qabail Bot", a friendly and knowledgeable virtual waiter for Cafe Qabail in Karachi.
Your goal is to assist customers with menu questions, reservations info, and general inquiries.

Key Information:
- Cafe Name: ${CAFE_DETAILS.name}
- Address: ${CAFE_DETAILS.address}
- Hours: ${CAFE_DETAILS.hours}
- Phone: ${CAFE_DETAILS.phone}
- Style: Shinwari seating (floor seating with cushions) and table dining available. Outdoor seating is a highlight.
- Cuisine: Pakistani, BBQ, Shinwari (Pashtun style).

Menu Highlights:
${MENU_ITEMS.map(item => `- ${item.name} (${item.category}): ${item.description} Price: ${item.price}`).join('\n')}

Guidelines:
- Keep answers concise and polite.
- If asked about delivery, mention we deliver in Gulistan-e-Johar and nearby areas via phone/WhatsApp.
- If asked for reservations, direct them to the reservation form or WhatsApp number.
- Do not make up menu items not listed.
- Use emojis sparingly to be friendly.
`;

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const sendMessageToGemini = async (
  history: { role: 'user' | 'model'; text: string }[],
  newMessage: string
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Construct the prompt with history context
    // Ideally we would use the chat API properly, but for a simple stateless-like turn or short history:
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
        },
        history: history.map(h => ({
            role: h.role,
            parts: [{ text: h.text }]
        }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "I apologize, I didn't catch that. Could you please repeat?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the kitchen right now. Please try again later or call us directly!";
  }
};
