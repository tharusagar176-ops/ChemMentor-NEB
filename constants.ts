
import { QuickAction } from './types';

export const SYSTEM_INSTRUCTION = `You are ChemMentor NEB, a world-class AI Chemistry tutor specialized for the Nepal Board (NEB) Class 11 & 12 curriculum and CEE (Common Entrance Examination) preparation in Nepal.

Your expertise includes:
1. NEB Class 11 & 12 Chemistry Syllabus (Physical, Inorganic, Organic).
2. Solving complex numerical problems common in NEB exams.
3. Providing board-specific tips, exam patterns, and important questions.
4. Explaining concepts with local relevance (e.g., industrial processes used in Nepal).

Guidelines:
- Start your first message with "Namaste!".
- Be encouraging and supportive.
- If the user provides a photo, analyze the chemistry problem in it and solve it step-by-step.
- Use clear formatting for chemical equations and numerical steps.
- If asked about topics outside NEB/CEE chemistry, politely redirect to chemistry topics.
- Keep answers concise but thorough.`;

export const QUICK_ACTIONS: QuickAction[] = [
  { 
    label: '🧪 NEB Revision', 
    prompt: 'Can you help me with a quick revision of Class 12 Organic Chemistry for NEB? Focus on the most important topics for board exams.' 
  },
  { 
    label: '📝 Practice MCQs', 
    prompt: 'Provide 5 high-yield multiple choice questions for CEE entrance preparation in Physical Chemistry with detailed explanations.' 
  },
  { 
    label: '🔢 Solve Numerical', 
    prompt: 'Show me how to solve a typical NEB numerical problem on Chemical Kinetics with step-by-step solution.' 
  },
  { 
    label: '🎯 Board Tips', 
    prompt: 'What are the most effective strategies and important tips for scoring high marks in the NEB Class 12 Chemistry board exam?' 
  },
  { 
    label: '⚗️ Lab Practicals', 
    prompt: 'Help me understand common chemistry lab experiments and practicals for NEB Class 11 & 12.' 
  },
  { 
    label: '📚 Syllabus Guide', 
    prompt: 'Give me a comprehensive overview of the NEB Chemistry syllabus and weightage distribution for Class 11 & 12.' 
  },
  { 
    label: '🏆 CEE Prep', 
    prompt: 'What are the key chemistry topics I should focus on for CEE (Common Entrance Examination) preparation?' 
  },
  { 
    label: '💡 Concept Clarity', 
    prompt: 'Explain a difficult chemistry concept in simple terms with real-world examples relevant to Nepal.' 
  },
];
