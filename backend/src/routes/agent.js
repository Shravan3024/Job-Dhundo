import { Router } from 'express';
import auth from '../middleware/auth.js';
import AgentOrchestrator from '../services/AgentOrchestrator.js';
import ResumeAnalyzerAgent from '../services/agents/ResumeAnalyzerAgent.js';
import JobDiscoveryAgent from '../services/agents/JobDiscoveryAgent.js';
import MatchScoringAgent from '../services/agents/MatchScoringAgent.js';
import ResumeTailoringAgent from '../services/agents/ResumeTailoringAgent.js';
import CoverLetterAgent from '../services/agents/CoverLetterAgent.js';
import SkillGapAgent from '../services/agents/SkillGapAgent.js';
import InterviewCoachAgent from '../services/agents/InterviewCoachAgent.js';
import CandidateProfile from '../models/CandidateProfile.js';
import { successResponse, errorResponse } from '../utils/helpers.js';

const router = Router();
const orchestrator = new AgentOrchestrator();

// ────────────────────────────────────────────
// POST /api/agent/workflow/full-analysis
// Run a full job-readiness analysis workflow
// ────────────────────────────────────────────
router.post('/workflow/full-analysis', auth, async (req, res, next) => {
  try {
    const { jobTitle, company } = req.body;
    const profile = await CandidateProfile.findOne({ userId: req.user._id });

    const workflow = await orchestrator.run(req.user._id, [
      {
        name: 'Analyze Resume',
        agent: new ResumeAnalyzerAgent({ useMock: false }),
        input: { resumeText: 'Current user resume text' },
      },
      {
        name: 'Discover Jobs',
        agent: new JobDiscoveryAgent({ useMock: false }),
        input: {
          skills: profile?.skills?.map((s) => s.name) || [],
          preferredLocations: profile?.preferredLocations || [],
        },
      },
      {
        name: 'Score Match',
        agent: new MatchScoringAgent(),
        input: {
          profile: profile || {},
          job: { title: jobTitle || 'Target Role', company: company || 'Target Company' },
        },
      },
      {
        name: 'Identify Skill Gaps',
        agent: new SkillGapAgent(),
        input: { profile: profile || {}, job: { title: jobTitle || 'Target Role' } },
      },
    ]);

    res.json(successResponse(workflow, 'Full analysis workflow completed'));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// POST /api/agent/workflow/application-prep
// Run an application preparation workflow
// ────────────────────────────────────────────
router.post('/workflow/application-prep', auth, async (req, res, next) => {
  try {
    const { jobTitle, company, jobDescription } = req.body;
    const profile = await CandidateProfile.findOne({ userId: req.user._id });

    const workflow = await orchestrator.run(req.user._id, [
      {
        name: 'Tailor Resume',
        agent: new ResumeTailoringAgent(),
        input: {
          resume: {},
          job: { jobTitle: jobTitle || 'Target Role', company: company || 'Target Company' },
        },
      },
      {
        name: 'Generate Cover Letter',
        agent: new CoverLetterAgent(),
        input: {
          profile: profile || {},
          job: {
            title: jobTitle || 'Target Role',
            company: company || 'Target Company',
            description: jobDescription || '',
          },
        },
      },
      {
        name: 'Score Match',
        agent: new MatchScoringAgent(),
        input: {
          profile: profile || {},
          job: { title: jobTitle || 'Target Role', company: company || 'Target Company' },
        },
      },
    ]);

    res.json(successResponse(workflow, 'Application prep workflow completed'));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// POST /api/agent/workflow/interview-prep
// Run an interview preparation workflow
// ────────────────────────────────────────────
router.post('/workflow/interview-prep', auth, async (req, res, next) => {
  try {
    const { jobTitle, company, interviewType } = req.body;
    const profile = await CandidateProfile.findOne({ userId: req.user._id });

    const workflow = await orchestrator.run(req.user._id, [
      {
        name: 'Skill Gap Analysis',
        agent: new SkillGapAgent(),
        input: { profile: profile || {}, job: { title: jobTitle || 'Target Role' } },
      },
      {
        name: 'Generate Interview Questions',
        agent: new InterviewCoachAgent(),
        input: {
          job: { title: jobTitle || 'Target Role', company: company || 'Target Company' },
          type: interviewType || 'mixed',
          count: 5,
        },
      },
    ]);

    res.json(successResponse(workflow, 'Interview prep workflow completed'));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// GET /api/agent/activity/:workflowId
// Get the status of a specific workflow
// ────────────────────────────────────────────
router.get('/activity/:workflowId', auth, async (req, res, next) => {
  try {
    const workflow = orchestrator.getWorkflow(req.params.workflowId, req.user._id);

    if (!workflow) {
      return res.status(404).json(errorResponse('Workflow not found'));
    }

    res.json(successResponse(workflow));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// GET /api/agent/activity
// List all tracked workflows
// ────────────────────────────────────────────
router.get('/activity', auth, async (req, res, next) => {
  try {
    const workflows = orchestrator.listWorkflows(req.user._id);
    res.json(
      successResponse({
        workflows,
        total: workflows.length,
      })
    );
  } catch (error) {
    next(error);
  }
});

export default router;
