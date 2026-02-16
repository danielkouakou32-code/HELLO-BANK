
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getBankingAdvice = async (query: string): Promise<string> => {
  if (!API_KEY) return "Désolé, l'assistant Hello bank! est temporairement indisponible.";

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: `Vous êtes l'assistant virtuel expert de Hello bank!. 
        Votre ton est moderne, dynamique, enthousiaste et expert. 
        Aidez les clients sur : l'ouverture de compte (Hello One, Hello Prime), le crédit conso, l'épargne et les services mobiles.
        Utilisez le vouvoiement. 
        Signez souvent par "Hello!" et rappelez que Hello bank! est "La banque mobile, mais pas que".`,
        temperature: 0.7,
      },
    });

    return response.text || "Je n'ai pas pu générer de réponse. Hello! Vous pouvez me reposer votre question ?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Une erreur technique est survenue. Nos équipes Hello Team s'en occupent !";
  }
};
