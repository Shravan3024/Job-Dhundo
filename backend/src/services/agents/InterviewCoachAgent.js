import BaseAgent from './BaseAgent.js';

/**
 * InterviewCoachAgent — generates interview questions for a specific job
 * and evaluates user answers with scoring and feedback.
 */
export default class InterviewCoachAgent extends BaseAgent {
  constructor(opts) {
    super('InterviewCoachAgent', opts);
  }

  /**
   * Generate interview questions.
   * @param {{ job: object, type: string, count?: number }} input
   */
  async executeMock(input) {
    await new Promise((r) => setTimeout(r, 300));

    const type = input?.type || 'mixed';

    const technicalQuestions = [
      {
        question: 'Explain the virtual DOM in React and how it improves performance compared to directly manipulating the real DOM.',
        expectedAnswer: 'The virtual DOM is a lightweight JavaScript representation of the real DOM. React uses a diffing algorithm to compare the current virtual DOM with the previous one, computing the minimal set of changes needed. It then batches these changes and applies them to the real DOM in a single operation, avoiding costly direct DOM manipulations. This reconciliation process makes updates efficient even in complex UIs.',
        category: 'technical',
        difficulty: 'medium',
      },
      {
        question: 'How would you optimize a React application that is experiencing slow rendering with large lists of data?',
        expectedAnswer: 'Several approaches: 1) Use virtualization libraries like react-window or react-virtualized to only render visible items. 2) Implement React.memo or useMemo to prevent unnecessary re-renders. 3) Use pagination or infinite scrolling. 4) Optimize state management to avoid passing large objects through context. 5) Use web workers for heavy computations. 6) Implement code splitting with React.lazy and Suspense.',
        category: 'technical',
        difficulty: 'hard',
      },
      {
        question: 'Describe the differences between useEffect, useLayoutEffect, and useInsertionEffect in React.',
        expectedAnswer: 'useEffect runs asynchronously after render and paint — suitable for data fetching, subscriptions, and side effects that don\'t need to block the browser. useLayoutEffect runs synchronously after render but before paint — useful for DOM measurements and synchronous mutations. useInsertionEffect (React 18+) runs before any DOM mutations — designed for CSS-in-JS libraries to inject styles before layout effects read them.',
        category: 'technical',
        difficulty: 'hard',
      },
      {
        question: 'How does TypeScript\'s type system help in a large-scale React application? Give specific examples.',
        expectedAnswer: 'TypeScript provides: 1) Props interface definitions ensuring components receive correct data. 2) Discriminated unions for handling complex state shapes. 3) Generic components for reusable type-safe abstractions. 4) Strict null checks preventing runtime errors. 5) IDE autocompletion and refactoring support. 6) API response type validation. Example: defining a union type for API states (loading | success | error) ensures exhaustive handling.',
        category: 'technical',
        difficulty: 'medium',
      },
      {
        question: 'Design a real-time notification system for a web application. Walk me through the architecture.',
        expectedAnswer: 'Architecture: 1) Backend publishes events to a message queue (Redis Pub/Sub or Kafka). 2) A WebSocket server (Socket.io) subscribes to relevant channels. 3) When a user connects, they join a room based on their user ID. 4) Events are pushed to connected clients in real-time. 5) Undelivered notifications are stored in a database (MongoDB) with read/unread status. 6) A REST API serves notification history. 7) Use exponential backoff for reconnection. 8) Consider SSE as a simpler alternative for one-way communication.',
        category: 'technical',
        difficulty: 'hard',
      },
    ];

    const behavioralQuestions = [
      {
        question: 'Tell me about a time when you had to lead a major technical migration or refactoring. How did you approach it?',
        expectedAnswer: 'Strong answers include: clear problem identification, stakeholder alignment, incremental migration strategy (not big-bang), metrics to track progress, team communication plan, handling resistance or setbacks, and measurable outcomes. Look for STAR format: Situation, Task, Action, Result.',
        category: 'behavioral',
        difficulty: 'medium',
      },
      {
        question: 'Describe a situation where you disagreed with a team member or manager about a technical decision. How did you handle it?',
        expectedAnswer: 'Look for: respectful disagreement, evidence-based arguments, willingness to prototype competing approaches, ability to commit after a decision is made even if it wasn\'t their preference, focus on team outcomes over personal ego.',
        category: 'behavioral',
        difficulty: 'medium',
      },
      {
        question: 'How do you prioritize when you have multiple high-priority tasks and tight deadlines?',
        expectedAnswer: 'Look for: structured prioritization framework (impact vs effort), communication with stakeholders about trade-offs, ability to delegate, asking for clarification on true priorities, breaking large tasks into smaller deliverables, and knowing when to ask for help.',
        category: 'behavioral',
        difficulty: 'easy',
      },
      {
        question: 'Tell me about a time you mentored someone. What was the outcome?',
        expectedAnswer: 'Look for: specific mentoring approach, patience and empathy, setting clear expectations, providing constructive feedback, celebrating growth, and measurable improvement in the mentee\'s performance or skills.',
        category: 'behavioral',
        difficulty: 'medium',
      },
      {
        question: 'Describe a production incident you were involved in. How did you handle it and what did you learn?',
        expectedAnswer: 'Look for: calm under pressure, systematic debugging approach, clear communication with stakeholders, root cause analysis, implementing preventive measures (monitoring, alerts, tests), and documenting lessons learned.',
        category: 'behavioral',
        difficulty: 'medium',
      },
    ];

    let questions;
    if (type === 'technical') {
      questions = technicalQuestions;
    } else if (type === 'behavioral') {
      questions = behavioralQuestions;
    } else {
      // mixed — interleave
      questions = [];
      const maxLen = Math.max(technicalQuestions.length, behavioralQuestions.length);
      for (let i = 0; i < maxLen; i++) {
        if (i < technicalQuestions.length) questions.push(technicalQuestions[i]);
        if (i < behavioralQuestions.length) questions.push(behavioralQuestions[i]);
      }
    }

    const count = input?.count || questions.length;

    return {
      questions: questions.slice(0, count).map((q) => ({
        ...q,
        userAnswer: '',
        score: null,
        feedback: '',
      })),
      sessionType: type,
      totalQuestions: Math.min(count, questions.length),
      estimatedDuration: Math.min(count, questions.length) * 5, // 5 minutes per question
    };
  }

  /**
   * Evaluate a user's answer to an interview question.
   * @param {{ question: string, expectedAnswer: string, userAnswer: string }} input
   */
  async evaluateAnswerMock(input) {
    await new Promise((r) => setTimeout(r, 200));

    const answerLength = (input?.userAnswer || '').length;

    // Simulate scoring based on answer length as a rough heuristic
    let score, feedback;
    if (answerLength > 200) {
      score = Math.floor(Math.random() * 15) + 78; // 78-92
      feedback = `Excellent answer! You demonstrated a strong understanding of the topic. Your explanation was thorough and well-structured. To improve further, consider adding a specific real-world example from your experience. Your mention of key concepts shows deep knowledge. Score: ${score}/100.`;
    } else if (answerLength > 50) {
      score = Math.floor(Math.random() * 15) + 60; // 60-74
      feedback = `Good answer with solid fundamentals. You covered the core concepts but could elaborate more on the practical implications. Try to include specific examples, metrics, or scenarios from your experience. Consider structuring your answer with the STAR method for behavioral questions. Score: ${score}/100.`;
    } else {
      score = Math.floor(Math.random() * 20) + 35; // 35-54
      feedback = `Your answer touches on the right area but lacks depth. Consider expanding on: 1) The specific technical mechanisms involved, 2) Why this matters in practice, 3) Trade-offs and alternatives, 4) Your personal experience with the topic. Practice structuring your responses with clear sections. Score: ${score}/100.`;
    }

    return {
      score,
      feedback,
      strengths: ['Demonstrates awareness of the core concept', 'Logical structure'],
      areasForImprovement: ['Add more specific examples', 'Discuss trade-offs', 'Mention real-world experience'],
    };
  }

  async executeAI({ job, type, count = 5 }) {
    if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY missing');
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `You are an expert technical interviewer. Generate ${count} interview questions for the following job posting.
    The questions should be a mix of ${type || 'technical and behavioral'} questions.
    
Job Posting:
${JSON.stringify(job, null, 2)}

Return ONLY a valid JSON object with the following structure:
{
  "questions": [
    {
      "question": "string",
      "expectedAnswer": "string (bullet points of what makes a good answer)",
      "category": "technical|behavioral",
      "difficulty": "easy|medium|hard"
    }
  ],
  "sessionType": "${type}",
  "totalQuestions": ${count},
  "estimatedDuration": ${count * 5}
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { temperature: 0.7, responseMimeType: "application/json" }
    });
    
    let responseText = response.text;
    if (responseText.startsWith('\`\`\`json')) responseText = responseText.replace(/^\`\`\`json/, '').replace(/\`\`\`$/, '');
    
    const data = JSON.parse(responseText);
    data.questions = data.questions.map(q => ({ ...q, userAnswer: '', score: null, feedback: '' }));
    return data;
  }

  async evaluateAnswerAI({ question, expectedAnswer, userAnswer }) {
    if (!process.env.GEMINI_API_KEY) throw new Error('GEMINI_API_KEY missing');
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `You are an expert interviewer evaluating a candidate's answer.
    
Question: ${question}
Expected Ideal Answer Guidelines: ${expectedAnswer}
Candidate's Answer: ${userAnswer}

Evaluate the candidate's answer based on the expectations. Return ONLY a valid JSON object with the following structure:
{
  "score": number (0-100),
  "feedback": "string (Constructive feedback explaining the score and how to improve)",
  "strengths": ["string"],
  "areasForImprovement": ["string"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { temperature: 0.3, responseMimeType: "application/json" }
    });
    
    let responseText = response.text;
    if (responseText.startsWith('\`\`\`json')) responseText = responseText.replace(/^\`\`\`json/, '').replace(/\`\`\`$/, '');
    
    return JSON.parse(responseText);
  }
}
