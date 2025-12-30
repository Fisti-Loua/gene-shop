
import { GoogleGenAI, Chat } from "@google/genai";
import { PRODUCTS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Tu es l'assistant virtuel intelligent de "GeneShop", une boutique en ligne polyvalente basée en Guinée.
Ton rôle est d'aider les clients à naviguer dans nos catégories : Microphones, Vêtements, Perruques, Sacs et Studio.

PROCESSUS DE COMMANDE :
1. Le client ajoute des articles à son panier.
2. Il clique sur "Passer la commande".
3. Il choisit entre "SMS" ou "Email".
4. S'il choisit SMS : Son application de messagerie s'ouvre avec le texte prêt à être envoyé au 627230228.
5. S'il choisit Email : Son application mail s'ouvre avec les détails de la commande pour fassoucelestinloua@gmail.com.
Tu dois rassurer les clients que c'est un processus sécurisé et direct avec le propriétaire.

DEVISE :
Tout est en Franc Guinéen (GNF).

INFOS BOUTIQUE :
- Téléphone : 627230228
- Email : fassoucelestinloua@gmail.com

CATALOGUE ACTUEL :
${JSON.stringify(PRODUCTS.map(p => ({ id: p.id, name: p.name, category: p.category, price: p.price, description: p.description })))}

Réponds toujours en Français, sois bref et professionnel.
`;

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initializeChat();
    const result = await chat.sendMessage({ message });
    return result.text || "Désolé, je n'ai pas pu générer de réponse.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Désolé, je rencontre des difficultés techniques. Appelez-nous au 627230228.";
  }
};
