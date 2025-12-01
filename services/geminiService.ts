import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AIAnalysisResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeBookingStyle = async (userNotes: string): Promise<AIAnalysisResponse> => {
    try {
        const schema: Schema = {
            type: Type.OBJECT,
            properties: {
                suggestion: {
                    type: Type.STRING,
                    description: "Uma sugestão profissional e curta baseada no pedido do cliente.",
                },
                estimatedDuration: {
                    type: Type.NUMBER,
                    description: "Duração estimada em minutos.",
                },
                complexity: {
                    type: Type.STRING,
                    enum: ["Baixa", "Média", "Alta"],
                    description: "Nível de complexidade do serviço.",
                },
                recommendedService: {
                    type: Type.STRING,
                    description: "Nome do serviço recomendado (ex: Corte Tesoura, Barba Completa, Degradê).",
                }
            },
            required: ["suggestion", "estimatedDuration", "complexity", "recommendedService"],
        };

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Você é um barbeiro especialista sênior da Alfa 2.0 Barbearia. Analise o seguinte pedido do cliente e forneça uma sugestão técnica: "${userNotes}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: schema,
                systemInstruction: "Seja breve, elegante e profissional. O tom deve ser moderno e premium.",
            }
        });

        const text = response.text;
        if (!text) {
            throw new Error("Sem resposta da IA");
        }
        return JSON.parse(text) as AIAnalysisResponse;

    } catch (error) {
        console.error("Erro ao analisar pedido:", error);
        // Fallback response
        return {
            suggestion: "Realizaremos uma consulta personalizada presencialmente para definir o melhor estilo.",
            estimatedDuration: 45,
            complexity: "Média",
            recommendedService: "Corte Personalizado"
        };
    }
};
