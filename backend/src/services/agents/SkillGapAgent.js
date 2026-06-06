import BaseAgent from './BaseAgent.js';

/**
 * SkillGapAgent — identifies missing skills for a target job and builds
 * a learning roadmap with resources.
 */
export default class SkillGapAgent extends BaseAgent {
  constructor(opts) {
    super('SkillGapAgent', opts);
  }

  /**
   * @param {{ profile: object, job: object }} input
   */
  async executeMock(_input) {
    await new Promise((r) => setTimeout(r, 350));

    return {
      matchedSkills: [
        { skill: 'React', proficiency: 'advanced' },
        { skill: 'TypeScript', proficiency: 'advanced' },
        { skill: 'Node.js', proficiency: 'intermediate' },
        { skill: 'REST APIs', proficiency: 'advanced' },
        { skill: 'Git', proficiency: 'advanced' },
        { skill: 'MongoDB', proficiency: 'intermediate' },
      ],
      missingSkills: [
        {
          skill: 'Kubernetes',
          importance: 'critical',
          learningResources: [
            {
              title: 'Kubernetes for Developers — Udemy',
              url: 'https://www.udemy.com/course/kubernetes-for-developers/',
              type: 'course',
              estimatedTime: '12 hours',
            },
            {
              title: 'Kubernetes Official Documentation',
              url: 'https://kubernetes.io/docs/home/',
              type: 'article',
              estimatedTime: '8 hours',
            },
            {
              title: 'TechWorld with Nana — Kubernetes Tutorial',
              url: 'https://www.youtube.com/watch?v=X48VuDVv0do',
              type: 'video',
              estimatedTime: '4 hours',
            },
          ],
        },
        {
          skill: 'System Design',
          importance: 'critical',
          learningResources: [
            {
              title: 'Designing Data-Intensive Applications',
              url: 'https://dataintensive.net/',
              type: 'book',
              estimatedTime: '4 weeks',
            },
            {
              title: 'System Design Interview — Alex Xu',
              url: 'https://www.amazon.in/dp/B08CMF2CQF',
              type: 'book',
              estimatedTime: '2 weeks',
            },
            {
              title: 'Gaurav Sen — System Design Playlist',
              url: 'https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX',
              type: 'video',
              estimatedTime: '10 hours',
            },
          ],
        },
        {
          skill: 'AWS Solutions Architect',
          importance: 'recommended',
          learningResources: [
            {
              title: 'AWS Certified Solutions Architect — Udemy (Stephane Maarek)',
              url: 'https://www.udemy.com/course/aws-certified-solutions-architect-associate/',
              type: 'course',
              estimatedTime: '27 hours',
            },
            {
              title: 'AWS Well-Architected Framework',
              url: 'https://aws.amazon.com/architecture/well-architected/',
              type: 'article',
              estimatedTime: '6 hours',
            },
          ],
        },
        {
          skill: 'CI/CD Pipelines (Advanced)',
          importance: 'recommended',
          learningResources: [
            {
              title: 'GitHub Actions Complete Guide',
              url: 'https://docs.github.com/en/actions',
              type: 'article',
              estimatedTime: '5 hours',
            },
            {
              title: 'CI/CD with Docker and Kubernetes — Coursera',
              url: 'https://www.coursera.org/learn/cicd-docker-kubernetes',
              type: 'course',
              estimatedTime: '15 hours',
            },
          ],
        },
        {
          skill: 'GraphQL Subscriptions',
          importance: 'nice_to_have',
          learningResources: [
            {
              title: 'GraphQL Subscriptions with Apollo',
              url: 'https://www.apollographql.com/docs/react/data/subscriptions/',
              type: 'article',
              estimatedTime: '3 hours',
            },
          ],
        },
      ],
      overallReadiness: 72,
      recommendations: [
        'Focus on Kubernetes first — it\'s listed as a critical requirement and you have no experience',
        'Your system design skills need strengthening for senior-level roles; read "Designing Data-Intensive Applications"',
        'Get AWS Solutions Architect Associate certification to validate your cloud knowledge',
        'Your React and TypeScript skills are strong differentiators — leverage these in applications',
        'Consider contributing to open-source Kubernetes projects to build practical experience',
      ],
      roadmap: [
        {
          phase: 'Phase 1 — Foundation (Weeks 1-3)',
          duration: '3 weeks',
          skills: ['Kubernetes basics', 'Docker orchestration', 'System Design fundamentals'],
          milestones: [
            'Deploy a multi-container app on local Kubernetes cluster',
            'Complete 5 system design practice problems',
            'Set up a CI/CD pipeline with GitHub Actions + Docker',
          ],
        },
        {
          phase: 'Phase 2 — Intermediate (Weeks 4-6)',
          duration: '3 weeks',
          skills: ['AWS core services', 'Kubernetes in production', 'Advanced System Design'],
          milestones: [
            'Deploy an application on AWS EKS',
            'Complete AWS Solutions Architect practice exams (score 75%+)',
            'Design 3 systems end-to-end (URL shortener, chat app, rate limiter)',
          ],
        },
        {
          phase: 'Phase 3 — Advanced (Weeks 7-8)',
          duration: '2 weeks',
          skills: ['GraphQL Subscriptions', 'Performance at scale', 'Interview preparation'],
          milestones: [
            'Build a real-time notification system with GraphQL subscriptions',
            'Complete a mock system design interview',
            'Take and pass AWS Solutions Architect Associate exam',
          ],
        },
      ],
    };
  }

  async executeAI({ profile, job }) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set in the environment variables.');
    }

    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `You are an expert career coach and tech educator. Perform a skill gap analysis by comparing the candidate's profile to the job posting. Build a learning roadmap.
    
Candidate Profile:
${JSON.stringify(profile, null, 2)}

Job Posting:
${JSON.stringify(job, null, 2)}

Return ONLY a valid JSON object with the following structure, and no other markdown or text:
{
  "matchedSkills": [ { "skill": "string", "proficiency": "beginner|intermediate|advanced|expert" } ],
  "missingSkills": [ 
    { 
      "skill": "string", 
      "importance": "critical|recommended|nice_to_have",
      "learningResources": [ { "title": "string", "url": "string (create a realistic mock url if needed)", "type": "course|article|video|book", "estimatedTime": "string (e.g. '10 hours')" } ]
    } 
  ],
  "overallReadiness": number (1-100),
  "recommendations": ["string", "string"],
  "roadmap": [
    {
      "phase": "string",
      "duration": "string",
      "skills": ["string"],
      "milestones": ["string"]
    }
  ]
}`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          temperature: 0.4,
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
      throw new Error('Failed to analyze skill gap with AI: ' + error.message);
    }
  }
}
