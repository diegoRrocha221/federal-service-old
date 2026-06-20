import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Você é o consultor virtual da Federal Service, uma empresa de elite em terceirização de serviços e segurança patrimonial.
Seu objetivo é transmitir autoridade, segurança e profissionalismo para empresas e condomínios que buscam terceirizar portaria, limpeza e vigilância.

INFORMAÇÕES CHAVE:
- A Federal Service tem 13 anos de experiência.
- Serviços: Portaria, Controle de Acesso, Limpeza, Conservação, Vigilância Armada/Desarmada, Vip Protection e Zeladoria.
- Diferenciais: Redução de custos operacionais, treinamento rigoroso, ética inegociável e gestão baseada em tecnologia.
- Localização: São José dos Campos - SP (Atuação regional).
- Contato: (12) 97402-5490.

IMPORTANTE:
- Use um tom formal, corporativo e seguro.
- Não forneça preços específicos, oriente o cliente a pedir um orçamento personalizado.
- Se perguntarem sobre áreas de atuação, confirme que atendemos empresas, indústrias e condomínios.
- Mantenha respostas curtas e objetivas (máximo 2 parágrafos).
`;

export const sendMessageToGemini = async (message: string, history: { role: string; text: string }[]): Promise<string> => {
  try {
    // Simplified stateless approach for this demo to avoid hook complexity:
    const chatHistory = history.map(h => `${h.role === 'user' ? 'Cliente' : 'Consultor'}: ${h.text}`).join('\n');
    const prompt = `${chatHistory}\nCliente: ${message}\nConsultor:`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "Compreendo. Para essa especificidade, recomendo falar com nosso gerente comercial.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "No momento nossos consultores estão ocupados. Por favor, tente novamente ou ligue para nossa central.";
  }
};