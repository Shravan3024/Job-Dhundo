import BaseAgent from './BaseAgent.js';

/**
 * ResumeAnalyzerAgent — parses a resume and extracts structured data
 * (skills, experience, education, summary).
 */
export default class ResumeAnalyzerAgent extends BaseAgent {
  constructor(opts) {
    super('ResumeAnalyzerAgent', opts);
  }

  /**
   * @param {{ resumeText: string }} input
   */
  async executeMock(_input) {
    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 300));

    return {
      skills: [
        { name: 'React', level: 'advanced', yearsOfExperience: 4 },
        { name: 'Node.js', level: 'intermediate', yearsOfExperience: 3 },
        { name: 'TypeScript', level: 'advanced', yearsOfExperience: 3 },
        { name: 'MongoDB', level: 'intermediate', yearsOfExperience: 2 },
        { name: 'PostgreSQL', level: 'intermediate', yearsOfExperience: 2 },
        { name: 'Docker', level: 'beginner', yearsOfExperience: 1 },
        { name: 'AWS', level: 'beginner', yearsOfExperience: 1 },
        { name: 'Python', level: 'intermediate', yearsOfExperience: 3 },
        { name: 'Git', level: 'advanced', yearsOfExperience: 5 },
        { name: 'REST APIs', level: 'advanced', yearsOfExperience: 4 },
        { name: 'GraphQL', level: 'intermediate', yearsOfExperience: 2 },
        { name: 'Redis', level: 'beginner', yearsOfExperience: 1 },
      ],
      experience: [
        {
          title: 'Senior Frontend Developer',
          company: 'TechCorp Solutions',
          location: 'Bangalore, India',
          startDate: '2022-03-01',
          endDate: null,
          current: true,
          description:
            'Led the frontend team in building a large-scale SaaS platform serving 50k+ users. Architected the component library and design system used across 12 product teams.',
          highlights: [
            'Reduced page load times by 40% through code splitting and lazy loading',
            'Led migration from JavaScript to TypeScript across 200+ components',
            'Mentored 4 junior developers and established code review guidelines',
          ],
        },
        {
          title: 'Full Stack Developer',
          company: 'InnovateTech',
          location: 'Hyderabad, India',
          startDate: '2020-06-01',
          endDate: '2022-02-28',
          current: false,
          description:
            'Developed and maintained multiple client-facing web applications using React and Node.js.',
          highlights: [
            'Built a real-time dashboard handling 10k concurrent WebSocket connections',
            'Implemented CI/CD pipelines reducing deployment time from 2 hours to 15 minutes',
            'Designed RESTful APIs serving 1M+ daily requests',
          ],
        },
        {
          title: 'Junior Web Developer',
          company: 'StartupHub',
          location: 'Pune, India',
          startDate: '2019-01-15',
          endDate: '2020-05-30',
          current: false,
          description:
            'Contributed to building the company\'s flagship e-commerce platform from scratch.',
          highlights: [
            'Developed responsive UI components used across 5 product pages',
            'Integrated payment gateway handling ₹2Cr+ monthly transactions',
          ],
        },
      ],
      education: [
        {
          degree: 'B.Tech Computer Science',
          institution: 'IIT Delhi',
          field: 'Computer Science and Engineering',
          startDate: '2015-08-01',
          endDate: '2019-05-30',
          gpa: 8.7,
        },
      ],
      certifications: [
        {
          name: 'AWS Certified Cloud Practitioner',
          issuer: 'Amazon Web Services',
          date: '2023-06-15',
          expiryDate: '2026-06-15',
          credentialId: 'AWS-CCP-2023-XXXX',
        },
        {
          name: 'Meta Front-End Developer Certificate',
          issuer: 'Meta (Coursera)',
          date: '2022-09-20',
          expiryDate: null,
          credentialId: 'META-FE-2022-XXXX',
        },
      ],
      projects: [
        {
          name: 'DevConnect',
          description: 'A social platform for developers to share projects and collaborate.',
          technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
          url: 'https://github.com/user/devconnect',
          highlights: ['500+ registered users', 'Real-time messaging and notifications'],
        },
        {
          name: 'TaskFlow',
          description: 'AI-powered project management tool with natural language task creation.',
          technologies: ['Next.js', 'Python', 'OpenAI API', 'PostgreSQL'],
          url: 'https://github.com/user/taskflow',
          highlights: [
            'Featured on Product Hunt with 200+ upvotes',
            'Integrates with Slack, GitHub, and Jira',
          ],
        },
      ],
      summary:
        'Experienced full-stack developer with 5+ years of expertise in building scalable web applications. Proficient in React, Node.js, and TypeScript with a strong background in system design and performance optimization. Passionate about mentoring teams and delivering high-quality, user-centric products. B.Tech from IIT Delhi with certifications in AWS and Meta Front-End development.',
      atsScore: 78,
    };
  }

  async executeAI({ resumeText, filePath, mimeType }) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set in the environment variables.');
    }

    const { GoogleGenAI } = await import('@google/genai');
    const fs = await import('fs');
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `You are an expert ATS (Applicant Tracking System) and HR recruiter. 
Analyze the provided resume document and extract the candidate's profile into structured JSON format.

Return ONLY a valid JSON object with the following structure, and no other markdown or text:
{
  "skills": [ { "name": "string", "level": "beginner|intermediate|advanced|expert", "yearsOfExperience": number } ],
  "experience": [ { "title": "string", "company": "string", "location": "string", "startDate": "YYYY-MM-DD", "endDate": "YYYY-MM-DD or null", "current": boolean, "description": "string", "highlights": ["string"] } ],
  "education": [ { "degree": "string", "institution": "string", "field": "string", "startDate": "YYYY-MM-DD", "endDate": "YYYY-MM-DD", "gpa": number } ],
  "certifications": [ { "name": "string", "issuer": "string", "date": "YYYY-MM-DD" } ],
  "projects": [ { "name": "string", "description": "string", "technologies": ["string"], "highlights": ["string"] } ],
  "summary": "A professional 3-4 sentence summary of the candidate.",
  "atsScore": number (1-100 score based on resume structure, impact, and clarity)
}`;

    const contents = [];
    if (filePath && fs.existsSync(filePath)) {
      const fileBuffer = fs.readFileSync(filePath);
      contents.push({
        inlineData: {
          data: fileBuffer.toString('base64'),
          mimeType: mimeType || 'application/pdf'
        }
      });
    } else {
      contents.push({ text: resumeText || 'No resume text provided' });
    }
    contents.push({ text: prompt });

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
          temperature: 0.2,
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
      throw new Error('Failed to analyze resume with AI: ' + error.message);
    }
  }
}
