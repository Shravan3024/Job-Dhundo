import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import SkillAssessment from '../models/SkillAssessment.js';
import CandidateProfile from '../models/CandidateProfile.js';
import auth from '../middleware/auth.js';
import SkillGapAgent from '../services/agents/SkillGapAgent.js';
import { successResponse, errorResponse } from '../utils/helpers.js';

const router = Router();
const skillGapAgent = new SkillGapAgent({ useMock: false });

// ────────────────────────────────────────────
// POST /api/skills/gap-analysis
// Perform a skill gap analysis for a target job
// ────────────────────────────────────────────
router.post(
  '/gap-analysis',
  auth,
  [
    body('jobTitle').optional().isString(),
    body('jobId').optional().isString(),
    body('requiredSkills').optional().isArray(),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json(errorResponse('Validation failed', errors.array()));
      }

      const profile = await CandidateProfile.findOne({ userId: req.user._id });

      const result = await skillGapAgent.execute({
        profile: profile || {},
        job: {
          title: req.body.jobTitle || 'Target Role',
          skills: req.body.requiredSkills || [],
          _id: req.body.jobId || null,
        },
      });

      if (!result.success) {
        return res.status(500).json(errorResponse('Skill gap analysis failed'));
      }

      // Save assessment to database
      const assessment = await SkillAssessment.create({
        userId: req.user._id,
        targetJobId: req.body.jobId || null,
        matchedSkills: result.data.matchedSkills,
        missingSkills: result.data.missingSkills,
        overallReadiness: result.data.overallReadiness,
        recommendations: result.data.recommendations,
        roadmap: result.data.roadmap,
      });

      res.status(201).json(
        successResponse(assessment, 'Skill gap analysis completed')
      );
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// GET /api/skills/assessments
// List all skill assessments for the user
// ────────────────────────────────────────────
router.get('/assessments', auth, async (req, res, next) => {
  try {
    const assessments = await SkillAssessment.find({ userId: req.user._id })
      .populate('targetJobId', 'title company')
      .sort({ createdAt: -1 });

    res.json(successResponse(assessments));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// GET /api/skills/assessments/:id
// Get a specific skill assessment
// ────────────────────────────────────────────
router.get('/assessments/:id', auth, async (req, res, next) => {
  try {
    const assessment = await SkillAssessment.findOne({
      _id: req.params.id,
      userId: req.user._id,
    }).populate('targetJobId', 'title company');

    if (!assessment) {
      return res.status(404).json(errorResponse('Assessment not found'));
    }

    res.json(successResponse(assessment));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// GET /api/skills/recommendations
// Get quick skill recommendations based on profile
// ────────────────────────────────────────────
router.get('/recommendations', auth, async (req, res, next) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.user._id });

    // Use the skill gap agent for general recommendations
    const result = await skillGapAgent.execute({
      profile: profile || {},
      job: { title: 'General Career Growth', skills: [] },
    });

    if (!result.success) {
      return res.status(500).json(errorResponse('Failed to generate recommendations'));
    }

    res.json(
      successResponse({
        currentSkills: profile?.skills || [],
        recommendations: result.data.recommendations,
        suggestedLearning: result.data.missingSkills.slice(0, 5),
        roadmap: result.data.roadmap,
      })
    );
  } catch (error) {
    next(error);
  }
});

export default router;
