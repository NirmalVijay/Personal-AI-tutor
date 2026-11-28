import { GoogleGenAI, Type } from "@google/genai";
import { Question } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const quizGenerationPrompt = (topic: string, difficulty: number, num_qs: number) => `
You are an expert educational content generator. Your task is to produce ${num_qs} high-quality multiple-choice questions for the topic: "${topic}".
The difficulty level should be approximately ${difficulty} on a 0.0 (easy) to 1.0 (hard) scale.

Please adhere to the following strict requirements:
1.  The output must be a valid JSON array of objects.
2.  Each object in the array represents a single question and must have the following keys: "question", "choices", "answer_index", and "explanation".
3.  "question" (string): The question text.
4.  "choices" (array of 4 strings): The possible answers. One must be correct. The distractors (incorrect answers) must be plausible and relevant to the topic.
5.  "answer_index" (integer from 0 to 3): The index of the correct answer in the "choices" array.
6.  "explanation" (string): A concise but clear explanation of why the correct answer is right and, if relevant, why the others are wrong.
7.  Do not include any text, titles, or formatting outside of the main JSON array. The entire response should be parsable as JSON.
`;

const quizSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        question: {
          type: Type.STRING,
          description: 'The question text.',
        },
        choices: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
          },
          description: 'An array of 4 possible answers.',
        },
        answer_index: {
          type: Type.INTEGER,
          description: 'The index of the correct answer in the choices array (0-3).',
        },
        explanation: {
          type: Type.STRING,
          description: 'A brief explanation for the correct answer.',
        },
      },
      required: ["question", "choices", "answer_index", "explanation"],
    },
};


export const generateQuiz = async (topic: string, difficulty: number, numQuestions: number): Promise<Question[]> => {
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: quizGenerationPrompt(topic, difficulty, numQuestions),
        config: {
            responseMimeType: "application/json",
            responseSchema: quizSchema,
        },
    });

    const jsonText = response.text.trim();
    const quizData = JSON.parse(jsonText);

    if (!Array.isArray(quizData)) {
        throw new Error("LLM returned a non-array response for quiz generation.");
    }

    return quizData as Question[];
  } catch (error) {
    console.error("Error generating quiz:", error);
    throw new Error("Failed to generate quiz. The AI tutor might be busy. Please try again later.");
  }
};


export const askTutor = async (question: string, history: { text: string, role: string }[]): Promise<string> => {
    try {
        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: "You are a friendly and encouraging personal tutor for a high school student. Your goal is to help the student understand concepts, not just give them the answer. When they ask a question, guide them through the thinking process. Use analogies and simple examples. Keep your tone positive and supportive. If a question is outside of academics, politely decline to answer. Use Markdown for formatting if it helps clarity."
            },
            history: history.map(h => ({
                role: h.role,
                parts: [{ text: h.text }]
            }))
        });

        const response = await chat.sendMessage({ message: question });
        return response.text;
    } catch (error) {
        console.error("Error asking tutor:", error);
        throw new Error("Failed to get an answer from the tutor. Please check your connection or try again.");
    }
};