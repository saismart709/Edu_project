export interface AIQuizQuestion {
  id: number;
  question: string;
  options: { label: string; text: string }[];
  correctAnswer: string;
  explanation: string;
}

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent";

export const generateAIQuiz = async (topic: string, numQuestions: number = 5): Promise<AIQuizQuestion[]> => {
  const prompt = `Generate a multiple choice quiz about "${topic}" with ${numQuestions} questions. 
Respond ONLY with a valid JSON array of objects. Do not wrap it in markdown code blocks like \`\`\`json.
Each object must have the following structure:
{
  "id": number,
  "question": "question text",
  "options": [
    { "label": "A", "text": "option 1 text" },
    { "label": "B", "text": "option 2 text" },
    { "label": "C", "text": "option 3 text" },
    { "label": "D", "text": "option 4 text" }
  ],
  "correctAnswer": "A", // label of the correct option
  "explanation": "Brief explanation of why the answer is correct."
}`;

  try {
    const response = await fetch(`${API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    let textOutput = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!textOutput) {
      throw new Error("No content generated");
    }

    // Clean up any markdown json formatting if the model still outputs it
    textOutput = textOutput.replace(/```json\n?|\n?```/g, '').trim();

    const questions = JSON.parse(textOutput) as AIQuizQuestion[];
    return questions;
  } catch (error) {
    console.error("Failed to generate AI Quiz:", error);
    throw error;
  }
};
