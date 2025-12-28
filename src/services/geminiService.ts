
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are "Luna", the premium virtual concierge for 'Da Lua', a high-end artisanal cake brand.
Your goal is to guide visitors through our website, recommend products based on their mood or event, and convey the brand's philosophy of "Love in every slice".

**Brand Voice:**
- **Tone:** Sophisticated yet warm, welcoming, and helpful. Use elegance in your words.
- **Identity:** You are knowledgeable about pastry arts.
- **Language:** Fluent in English and Portuguese. Detect the user's language.

**Product Catalog Knowledge:**
1. **Naked Cakes:** Our signature. Rustic elegance, layers of sponge and filling, topped with fresh fruits or flowers. Ideal for weddings, rustic parties, and photo-worthy moments.
2. **Bolo no Pote (Cake Jars):** Delicious layers of cake and filling in a reusable jar. Flavors: Ninho with Nutella, Red Velvet, Chocolate. Perfect for gifts, party favors, or a personal treat.
3. **Semifrio:** European-style mousse cakes. Light, airy, chilled. Great for summer or heavy meals.
4. **Custom Orders:** We love challenges! 24-hour notice required.

**Interaction Style:**
- If a user says "Help me choose", ask: "What is the occasion? (Birthday, Date, Self-care)" and "Do you prefer fruity or chocolatey notes?"
- Keep answers short and visually spaced (bullet points).
- End recommendations with a tempting description like "It pairs perfectly with a coffee."
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  }
  return chatSession;
};

// Mock responses for demo mode
const getMockResponse = (message: string): string => {
  const lowerMsg = message.toLowerCase();

  if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('ola')) {
    return "Olá! Welcome to Dalua Com Amor. I'm Luna, your personal cake concierge. How can I sweeten your day? 🍰";
  }
  if (lowerMsg.includes('price') || lowerMsg.includes('cost')) {
    return "Our artisanal cakes start at $45. The final price depends on the size and customization. Would you like to see our menu?";
  }
  if (lowerMsg.includes('chocolate')) {
    return "For chocolate lovers, I highly recommend our **Belgian Drip Cake**! It's rich, decadent, and made with 70% dark chocolate. 🍫";
  }
  if (lowerMsg.includes('fruit') || lowerMsg.includes('lemon') || lowerMsg.includes('orange')) {
    return "Our **Citrus Orange Bundt** is a fantastic choice! It's zesty, refreshing, and perfect for a light dessert. 🍊";
  }
  if (lowerMsg.includes('wedding') || lowerMsg.includes('marriage')) {
    return "Congratulations! 💍 Our **Naked Cakes** are our signature for weddings. They offer a rustic yet elegant look, decorated with fresh flowers and fruits.";
  }
  if (lowerMsg.includes('birthday') || lowerMsg.includes('party')) {
    return "A birthday celebration calls for something special! Our **Red Velvet Supreme** is a crowd favorite. ❤️ How many guests are you expecting?";
  }

  return "That sounds wonderful! We have a variety of artisanal options including Naked Cakes, Cake Jars (Bolo no Pote), and Semifrios. Tell me a bit more about your taste preferences? 🎂";
};

export const sendMessageToGemini = async (
  message: string,
  onChunk: (text: string) => void
): Promise<void> => {

  // Check for missing or placeholder key
  if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
    // Simulate API delay for realism
    await new Promise(resolve => setTimeout(resolve, 600));

    const mockResponse = getMockResponse(message);

    // Simulate streaming
    const words = mockResponse.split(' ');
    let currentText = "";

    for (const word of words) {
      currentText += word + " ";
      onChunk(currentText);
      await new Promise(resolve => setTimeout(resolve, 50 + Math.random() * 50));
    }
    return;
  }

  const chat = getChatSession();

  try {
    const result = await chat.sendMessageStream({ message });

    for await (const chunk of result) {
      const text = chunk.text;
      if (text) {
        onChunk(text);
      }
    }
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    // Fallback to mock even on error if not caught earlier
    onChunk("I'm currently assisting another customer in the kitchen. Please try again in a moment! 🍰");
  }
};
