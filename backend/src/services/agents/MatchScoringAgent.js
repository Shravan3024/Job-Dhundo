import BaseAgent from './BaseAgent.js';

/**
 * MatchScoringAgent — compares a candidate profile against a job posting
 * and produces a compatibility score with strengths / weaknesses.
 */
export default class MatchScoringAgent extends BaseAgent {
  constructor(opts) {
    super('MatchScoringAgent', opts);
  }

  /**
   * @param {{ profile: object, job: object }} input
   */
  async executeMock(_input) {
    await new Promise((r) => setTimeout(r, 250));

    return {
      matchScore: 85,
      breakdown: {
        skillsMatch: 88,
        experienceMatch: 82,
        educationMatch: 90,
        locationMatch: 100,
        salaryMatch: 75,
      },
      strengths: [
        'Strong React experience (4 years) matches the required 3+ years',
        'TypeScript proficiency aligns perfectly with the tech stack',
        'Previous experience building large-scale SaaS applications',
        'B.Tech from IIT Delhi exceeds education requirements',
        'Track record of performance optimization directly relevant',
        'Experience mentoring junior developers demonstrates leadership',
      ],
      weaknesses: [
        'No Kubernetes experience — listed as preferred skill',
        'Limited cloud infrastructure experience (only 1 year AWS)',
        'No experience with GraphQL subscriptions mentioned in job posting',
        'Salary expectation may be slightly above the offered range',
      ],
      recommendations: [
        'Highlight your performance optimization work at TechCorp in the application',
        'Consider getting AWS Solutions Architect certification to strengthen cloud skills',
        'Mention your DevConnect project\'s Socket.io experience as relevant to real-time requirements',
        'Prepare to discuss system design for large-scale applications in interviews',
      ],
      cultureFit: {
        score: 80,
        notes: 'Your background in collaborative team environments and mentorship aligns well with the company\'s engineering culture.',
      },
    };
  }

  async executeAI({ profile, job }) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set in the environment variables.');
    }

    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `You are an expert HR evaluator. Compare the candidate's profile to the job posting and generate a match analysis.
    
Candidate Profile:
${JSON.stringify(profile, null, 2)}

Job Posting:
${JSON.stringify(job, null, 2)}

Return ONLY a valid JSON object with the following structure, and no other markdown or text:
{
  "matchScore": number (1-100),
  "breakdown": {
    "skillsMatch": number,
    "experienceMatch": number,
    "educationMatch": number,
    "locationMatch": number,
    "salaryMatch": number
  },
  "strengths": ["string", "string"],
  "weaknesses": ["string", "string"],
  "recommendations": ["string", "string"],
  "cultureFit": {
    "score": number,
    "notes": "string"
  }
}`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          temperature: 0.3,
          responseMimeType: "application/json"
        }
      });
      
      let responseText = response.text;
      if (responseText.startsWith('\`\`\`json')) {
        responseText = responseText.replace(/^\`\`\`json/, '').replace(/\`\`\`$/, '');
      }
      
      return JSON.parse(responseText);
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw new Error('Failed to score match with AI: ' + error.message);
    }
  }
}
