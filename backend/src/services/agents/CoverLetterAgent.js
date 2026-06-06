import BaseAgent from './BaseAgent.js';

/**
 * CoverLetterAgent — generates personalized cover letters for job applications.
 */
export default class CoverLetterAgent extends BaseAgent {
  constructor(opts) {
    super('CoverLetterAgent', opts);
  }

  /**
   * @param {{ profile: object, job: object, tone?: string }} input
   */
  async executeMock(_input) {
    await new Promise((r) => setTimeout(r, 400));

    const companyName = _input?.job?.company || 'Flipkart';
    const jobTitle = _input?.job?.title || 'Senior React Developer';

    return {
      coverLetter: `Dear Hiring Manager,

I am writing to express my strong interest in the ${jobTitle} position at ${companyName}. With over five years of experience building scalable web applications using React and TypeScript, I am confident that my skills and passion align perfectly with your team's goals.

In my current role as Senior Frontend Developer at TechCorp Solutions, I have led the frontend architecture for a SaaS platform serving over 50,000 daily active users. I spearheaded a migration of 200+ components from JavaScript to TypeScript, significantly improving code reliability and developer productivity. One of my proudest achievements was reducing page load times by 40% through strategic code splitting and lazy loading — an optimization mindset I would bring to ${companyName}'s engineering challenges.

What excites me most about this opportunity is ${companyName}'s commitment to building world-class user experiences at scale. Having worked on applications handling millions of daily requests, I understand the unique challenges of building performant, reliable frontend systems. My experience with component libraries, design systems, and performance optimization directly maps to the responsibilities outlined in this role.

Beyond technical skills, I am deeply committed to team growth. At TechCorp, I mentored four junior developers and established code review guidelines that improved our team's code quality by measurable metrics. I believe great software is built by empowered, collaborative teams, and I would love to contribute to ${companyName}'s engineering culture.

I am particularly drawn to ${companyName}'s impact on millions of users across India, and I am eager to contribute my expertise in React, TypeScript, and scalable frontend architecture to your team.

Thank you for considering my application. I would welcome the opportunity to discuss how my experience and enthusiasm can contribute to ${companyName}'s continued success.

Warm regards,
[Candidate Name]`,
      metadata: {
        tone: 'professional',
        wordCount: 265,
        keyThemes: [
          'Scalable frontend architecture',
          'Performance optimization',
          'Team leadership and mentorship',
          'TypeScript migration experience',
          'User-centric development',
        ],
        customizedFor: {
          company: companyName,
          role: jobTitle,
        },
      },
    };
  }

  async executeAI({ profile, job, tone = 'professional' }) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set in the environment variables.');
    }

    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `You are an expert career coach and copywriter.
Generate a highly personalized cover letter for the following candidate applying to the specified job.

Candidate Profile:
${JSON.stringify(profile, null, 2)}

Job Details:
${JSON.stringify(job, null, 2)}

Tone Preference: ${tone}

Return ONLY a valid JSON object with the following structure, and no other markdown or text:
{
  "coverLetter": "The full text of the cover letter with paragraphs.",
  "metadata": {
    "tone": "${tone}",
    "wordCount": number,
    "keyThemes": ["string array of 3-5 key themes emphasized"],
    "customizedFor": {
      "company": "string",
      "role": "string"
    }
  }
}`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          temperature: 0.7,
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
      throw new Error('Failed to generate cover letter with AI: ' + error.message);
    }
  }
}
