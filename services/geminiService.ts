import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateQuizQuestions = async (topic: string, difficulty: 'easy' | 'medium' | 'hard'): Promise<QuizQuestion[]> => {
  try {
    const prompt = `Generate a quiz about "${topic}" with difficulty level "${difficulty}".
    Create exactly 5 multiple-choice questions.
    Each question should have 4 options.
    Provide the correct answer index (0-3) and a brief explanation.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.INTEGER },
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswerIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING }
            },
            required: ["id", "question", "options", "correctAnswerIndex", "explanation"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as QuizQuestion[];
    }
    return [];
  } catch (error) {
    console.error("Error generating quiz:", error);
    // Fallback static data in case of API failure or limit
    return [
      {
        id: 1,
        question: "Could not generate AI quiz. Which framework is this app built with?",
        options: ["Vue", "Angular", "React", "Svelte"],
        correctAnswerIndex: 2,
        explanation: "This application is built using React 18+ and TypeScript."
      }
    ];
  }
};

export const generateCourseSummary = async (courseTitle: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Write a short, engaging 2-sentence marketing summary for a course titled "${courseTitle}". Use emojis.`,
    });
    return response.text || "Un curso increíble para potenciar tus habilidades. 🚀";
  } catch (error) {
    return "Descubre nuevas habilidades con este curso premium.";
  }
};