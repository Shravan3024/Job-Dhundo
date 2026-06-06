import BaseAgent from './BaseAgent.js';

/**
 * JobDiscoveryAgent — searches and ranks jobs based on candidate profile.
 */
export default class JobDiscoveryAgent extends BaseAgent {
  constructor(opts) {
    super('JobDiscoveryAgent', opts);
  }

  /**
   * @param {{ skills: string[], preferredLocations: string[], jobType: string, experienceLevel: string }} input
   */
  async executeMock(_input) {
    await new Promise((r) => setTimeout(r, 400));

    return {
      jobs: [
        {
          title: 'Senior React Developer',
          company: 'Flipkart',
          companyLogo: null,
          description: 'Join Flipkart\'s frontend team to build next-gen e-commerce experiences using React and TypeScript. You\'ll work on the product detail pages, checkout flow, and seller dashboard serving millions of daily users.',
          requirements: ['5+ years React experience', 'TypeScript proficiency', 'Experience with large-scale applications', 'Strong CS fundamentals'],
          responsibilities: ['Build and maintain React components', 'Optimize performance for high-traffic pages', 'Collaborate with design and backend teams', 'Participate in architecture decisions'],
          skills: ['React', 'TypeScript', 'Redux', 'Node.js', 'GraphQL', 'Jest'],
          location: 'Bangalore, India',
          type: 'full-time',
          experienceLevel: 'senior',
          salary: { min: 3000000, max: 4500000, currency: 'INR' },
          applicationDeadline: '2026-07-15',
          source: 'discovered',
          matchScore: 92,
        },
        {
          title: 'Full Stack Engineer',
          company: 'Razorpay',
          companyLogo: null,
          description: 'Razorpay is looking for a Full Stack Engineer to work on our payments infrastructure. Build APIs and dashboards that process billions of rupees in transactions.',
          requirements: ['3+ years full-stack experience', 'Node.js and React', 'Database design', 'API design skills'],
          responsibilities: ['Develop payment processing features', 'Design and build REST APIs', 'Write comprehensive tests', 'Participate in on-call rotations'],
          skills: ['Node.js', 'React', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
          location: 'Bangalore, India',
          type: 'full-time',
          experienceLevel: 'mid',
          salary: { min: 2500000, max: 3800000, currency: 'INR' },
          applicationDeadline: '2026-07-20',
          source: 'discovered',
          matchScore: 88,
        },
        {
          title: 'Frontend Engineer — Design Systems',
          company: 'Swiggy',
          companyLogo: null,
          description: 'Build and maintain Swiggy\'s shared component library used by 20+ product teams. Define design tokens, accessibility standards, and documentation.',
          requirements: ['4+ years frontend experience', 'Component library experience', 'Strong CSS/design skills', 'Storybook knowledge'],
          responsibilities: ['Build reusable UI components', 'Write component documentation', 'Ensure accessibility compliance', 'Collaborate with designers'],
          skills: ['React', 'TypeScript', 'CSS-in-JS', 'Storybook', 'Figma', 'A11y'],
          location: 'Bangalore, India',
          type: 'full-time',
          experienceLevel: 'senior',
          salary: { min: 2800000, max: 4200000, currency: 'INR' },
          applicationDeadline: '2026-07-10',
          source: 'discovered',
          matchScore: 85,
        },
        {
          title: 'Software Engineer — Platform',
          company: 'Google',
          companyLogo: null,
          description: 'Work on Google Cloud Platform infrastructure, building tools and services used by millions of developers worldwide.',
          requirements: ['Strong problem-solving skills', 'Experience with distributed systems', 'Proficiency in at least one systems language', 'CS degree preferred'],
          responsibilities: ['Design scalable platform services', 'Write high-quality production code', 'Conduct code reviews', 'Drive technical design discussions'],
          skills: ['Python', 'Go', 'Kubernetes', 'gRPC', 'Distributed Systems'],
          location: 'Hyderabad, India',
          type: 'full-time',
          experienceLevel: 'senior',
          salary: { min: 4000000, max: 6500000, currency: 'INR' },
          applicationDeadline: '2026-08-01',
          source: 'discovered',
          matchScore: 72,
        },
        {
          title: 'Lead Frontend Developer',
          company: 'PhonePe',
          companyLogo: null,
          description: 'Lead a team of 8 frontend engineers building India\'s most popular digital payments app. Drive the technical roadmap for the merchant-facing dashboard.',
          requirements: ['6+ years frontend experience', '2+ years team lead experience', 'React ecosystem mastery', 'Performance optimization expertise'],
          responsibilities: ['Lead technical architecture', 'Mentor and grow the team', 'Define coding standards', 'Collaborate with product and design'],
          skills: ['React', 'TypeScript', 'Micro-frontends', 'Webpack', 'Node.js'],
          location: 'Bangalore, India',
          type: 'full-time',
          experienceLevel: 'lead',
          salary: { min: 4500000, max: 6000000, currency: 'INR' },
          applicationDeadline: '2026-07-25',
          source: 'discovered',
          matchScore: 80,
        },
        {
          title: 'Backend Engineer — Microservices',
          company: 'Zerodha',
          companyLogo: null,
          description: 'Build low-latency trading APIs at India\'s largest stock broker. Work with real-time data streams processing millions of trades daily.',
          requirements: ['3+ years backend experience', 'Go or Node.js', 'Experience with message queues', 'Understanding of financial systems'],
          responsibilities: ['Build trading APIs', 'Optimize latency-critical paths', 'Design event-driven systems', 'Monitor production systems'],
          skills: ['Node.js', 'Go', 'Kafka', 'Redis', 'PostgreSQL', 'Docker'],
          location: 'Bangalore, India',
          type: 'full-time',
          experienceLevel: 'mid',
          salary: { min: 2200000, max: 3500000, currency: 'INR' },
          applicationDeadline: '2026-07-30',
          source: 'discovered',
          matchScore: 75,
        },
        {
          title: 'React Native Developer',
          company: 'CRED',
          companyLogo: null,
          description: 'Build beautiful, performant mobile experiences for CRED\'s premium credit card management app used by millions.',
          requirements: ['3+ years React Native experience', 'iOS and Android knowledge', 'Animation and gesture handling', 'App store deployment experience'],
          responsibilities: ['Build mobile features', 'Optimize app performance', 'Write native modules when needed', 'Ensure pixel-perfect UI'],
          skills: ['React Native', 'TypeScript', 'iOS', 'Android', 'Redux', 'Animations'],
          location: 'Bangalore, India',
          type: 'full-time',
          experienceLevel: 'mid',
          salary: { min: 2500000, max: 4000000, currency: 'INR' },
          applicationDeadline: '2026-07-18',
          source: 'discovered',
          matchScore: 70,
        },
        {
          title: 'Senior Software Engineer',
          company: 'Microsoft',
          companyLogo: null,
          description: 'Join the Azure DevOps team to build CI/CD tools used by enterprise customers worldwide. Focus on pipeline execution engine and integrations.',
          requirements: ['5+ years software engineering', 'Cloud platform experience', 'CI/CD knowledge', 'Strong debugging skills'],
          responsibilities: ['Design and implement features', 'Write reliable, testable code', 'Participate in design reviews', 'Support production incidents'],
          skills: ['Node.js', 'TypeScript', 'Azure', 'Docker', 'Kubernetes', 'REST APIs'],
          location: 'Hyderabad, India',
          type: 'full-time',
          experienceLevel: 'senior',
          salary: { min: 3500000, max: 5500000, currency: 'INR' },
          applicationDeadline: '2026-08-05',
          source: 'discovered',
          matchScore: 82,
        },
        {
          title: 'Full Stack Developer — Contract',
          company: 'Toptal',
          companyLogo: null,
          description: 'Work with top Silicon Valley startups on 3-6 month engagements. Build MVPs and scale existing products using modern web technologies.',
          requirements: ['4+ years full-stack experience', 'Self-motivated', 'Excellent communication', 'Portfolio of shipped products'],
          responsibilities: ['Build complete features end-to-end', 'Communicate directly with stakeholders', 'Write clean, documented code', 'Meet sprint deadlines'],
          skills: ['React', 'Node.js', 'PostgreSQL', 'MongoDB', 'AWS', 'TypeScript'],
          location: 'Remote',
          type: 'contract',
          experienceLevel: 'senior',
          salary: { min: 60, max: 100, currency: 'USD/hr' },
          applicationDeadline: null,
          source: 'discovered',
          matchScore: 86,
        },
        {
          title: 'DevOps Engineer',
          company: 'Atlassian',
          companyLogo: null,
          description: 'Build and maintain the CI/CD infrastructure for Jira and Confluence. Automate everything from builds to production deployments.',
          requirements: ['3+ years DevOps experience', 'Kubernetes and Docker', 'CI/CD pipelines', 'Infrastructure as Code'],
          responsibilities: ['Manage Kubernetes clusters', 'Build deployment pipelines', 'Monitor system reliability', 'Automate operational tasks'],
          skills: ['Kubernetes', 'Docker', 'Terraform', 'AWS', 'Python', 'Jenkins'],
          location: 'Bangalore, India',
          type: 'full-time',
          experienceLevel: 'mid',
          salary: { min: 2800000, max: 4000000, currency: 'INR' },
          applicationDeadline: '2026-07-22',
          source: 'discovered',
          matchScore: 58,
        },
        {
          title: 'AI/ML Engineer',
          company: 'Ola',
          companyLogo: null,
          description: 'Build ML models for ride pricing, demand prediction, and driver-rider matching at scale.',
          requirements: ['3+ years ML experience', 'Python and TensorFlow/PyTorch', 'Experience with recommendation systems', 'Strong math background'],
          responsibilities: ['Train and deploy ML models', 'Build data pipelines', 'Run A/B experiments', 'Collaborate with product teams'],
          skills: ['Python', 'TensorFlow', 'PyTorch', 'SQL', 'Spark', 'Docker'],
          location: 'Bangalore, India',
          type: 'full-time',
          experienceLevel: 'mid',
          salary: { min: 3000000, max: 4800000, currency: 'INR' },
          applicationDeadline: '2026-07-28',
          source: 'discovered',
          matchScore: 45,
        },
        {
          title: 'Frontend Developer — Internship',
          company: 'Zomato',
          companyLogo: null,
          description: 'Join Zomato as a frontend intern and work on live features seen by millions. Get mentorship from senior engineers.',
          requirements: ['Currently pursuing CS degree', 'Basic React knowledge', 'HTML/CSS proficiency', 'Eagerness to learn'],
          responsibilities: ['Build UI features under guidance', 'Write unit tests', 'Participate in stand-ups', 'Present work in demos'],
          skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Git'],
          location: 'Gurugram, India',
          type: 'internship',
          experienceLevel: 'entry',
          salary: { min: 50000, max: 75000, currency: 'INR' },
          applicationDeadline: '2026-07-05',
          source: 'discovered',
          matchScore: 40,
        },
      ],
      totalFound: 12,
      searchCriteria: {
        skills: _input?.skills || ['React', 'Node.js', 'TypeScript'],
        locations: _input?.preferredLocations || ['Bangalore', 'Remote'],
        type: _input?.jobType || 'full-time',
      },
    };
  }

  async executeAI({ skills, preferredLocations, jobType, experienceLevel, searchQuery }) {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set in the environment variables.');
    }

    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `You are an AI job discovery agent. Based on the candidate's preferences, generate a list of 10 highly realistic job postings.
    
Candidate Profile:
- Skills: ${skills.join(', ')}
- Preferred Locations: ${preferredLocations.join(', ')}
- Target Job Type: ${jobType}
- Target Experience Level: ${experienceLevel}
- Custom Search Query: ${searchQuery}

Return ONLY a valid JSON object with the following structure, and no other markdown or text:
{
  "jobs": [
    {
      "title": "Job title",
      "company": "Realistic company name",
      "description": "2-3 sentences describing the role.",
      "requirements": ["req 1", "req 2"],
      "responsibilities": ["resp 1", "resp 2"],
      "skills": ["Skill 1", "Skill 2"],
      "location": "City, Country or Remote",
      "type": "full-time|part-time|contract|internship",
      "experienceLevel": "entry|mid|senior|lead|executive",
      "salary": { "min": number, "max": number, "currency": "USD" },
      "applicationDeadline": "YYYY-MM-DD",
      "source": "ai_discovery",
      "matchScore": number (1-100 indicating how well it matches the candidate's skills)
    }
  ],
  "totalFound": 10,
  "searchCriteria": {
    "skills": ["..."],
    "locations": ["..."],
    "type": "..."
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
      throw new Error('Failed to discover jobs with AI: ' + error.message);
    }
  }
}
