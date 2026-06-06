import 'dotenv/config';
import mongoose from 'mongoose';
import JobDiscoveryAgent from './src/services/agents/JobDiscoveryAgent.js';

async function test() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to DB');
  
  const agent = new JobDiscoveryAgent({ useMock: false });
  try {
    const res = await agent.execute({
      skills: ['React', 'Node.js'],
      preferredLocations: ['Bangalore'],
      jobType: 'full-time',
      experienceLevel: 'mid',
      searchQuery: ''
    });
    console.log(JSON.stringify(res, null, 2));
  } catch (err) {
    console.error('Error:', err);
  } finally {
    process.exit(0);
  }
}

test();
