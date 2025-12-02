import { matchSupportRule } from '../../config/rules.js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

export type SupportSource = 'rule' | 'ai' | 'fallback';

export interface SupportAnswer {
  source: SupportSource;
  answer: string;
}

const geminiApiKey = process.env.GEMINI_API_KEY;
const genAI = geminiApiKey ? new GoogleGenerativeAI(geminiApiKey) : null;

const MODEL = 'gemini-2.0-flash';

export async function getSupportAnswer(question: string): Promise<SupportAnswer> {

  const ruleAnswer = matchSupportRule(question);
  if (ruleAnswer) {
    return { source: 'rule', answer: ruleAnswer };
  }

  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: MODEL });

      const prompt =
        `You are a helpful assistant for an Energy Management System (EMS). ` +
        `Answer briefly, technically correct, and clearly. Focus on:\n` +
        `- energy consumption\n` +
        `- tariffs\n` +
        `- device status\n\n` +
        `User question: ${question}`;

      const result = await model.generateContent(prompt);

      const output = result.response?.text() || '';

      return {
        source: 'ai',
        answer: output.trim(),
      };
    } catch (err) {
      console.error('Gemini AI error:', err);
    }
  }

  return {
    source: 'fallback',
    answer:
      'I could not automatically answer this question. An administrator will review your message and reply as soon as possible.',
  };
}
