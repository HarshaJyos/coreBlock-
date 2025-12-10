import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using Flash for quick UI responses and text generation
const TEXT_MODEL = 'gemini-2.5-flash';

export const generateStepDetails = async (projectTitle: string, stepNumber: number): Promise<{ title: string, content: string }> => {
  try {
    const prompt = `
      You are an expert coding instructor for a "Build Your Own X" platform.
      Create detailed instructions for Step ${stepNumber} of a project titled "${projectTitle}".
      
      Structure the response as JSON with two keys:
      - "title": A short title for this step (e.g., "Bind to Port", "Implement Handshake").
      - "content": Markdown formatted detailed instructions on what the student needs to implement. Include code snippets in the markdown.
      
      Make it challenging but clear.
    `;

    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    const text = response.text;
    if (!text) return { title: `Step ${stepNumber}`, content: "Failed to generate content." };
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      title: "Connection Error",
      content: "Could not connect to the AI tutor. Please check your API key."
    };
  }
};

export const simulateTestRun = async (projectTitle: string, stepNumber: number, userCodeSnippet: string): Promise<{ passed: boolean, output: string }> => {
  try {
    const prompt = `
      You are a CI/CD test runner.
      The user is building: "${projectTitle}".
      They are on Step ${stepNumber}.
      They provided this code/explanation: "${userCodeSnippet}".

      Determine if they have likely passed the step based on the explanation or code.
      
      Return JSON:
      - "passed": boolean
      - "output": A simulated terminal output string. If passed, show passing tests (green). If failed, show meaningful error messages.
      Use standard terminal styling logic (no color codes, just text).
    `;

    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) return { passed: false, output: "Error running tests." };
    
    return JSON.parse(text);
  } catch (error) {
    return { passed: false, output: "System Error: AI Test Runner unavailable." };
  }
};

export const getAiAssistance = async (context: string, query: string): Promise<string> => {
  try {
      const response = await ai.models.generateContent({
          model: TEXT_MODEL,
          contents: `Context: ${context}\n\nStudent Question: ${query}\n\nAnswer helpfully and briefly:`,
      });
      return response.text || "No response generated.";
  } catch (e) {
      return "AI Assistant is currently offline.";
  }
}