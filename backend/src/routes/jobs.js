import { Router } from 'express';
import { query, validationResult } from 'express-validator';
import Job from '../models/Job.js';
import auth, { authorize } from '../middleware/auth.js';
import JobDiscoveryAgent from '../services/agents/JobDiscoveryAgent.js';
import MatchScoringAgent from '../services/agents/MatchScoringAgent.js';
import CandidateProfile from '../models/CandidateProfile.js';
import { successResponse, errorResponse, paginate } from '../utils/helpers.js';

const router = Router();
const jobDiscovery = new JobDiscoveryAgent({ useMock: false });
const matchScoring = new MatchScoringAgent({ useMock: false });

// ────────────────────────────────────────────
// GET /api/jobs/search
// Search jobs (uses agent for AI-powered discovery)
// ────────────────────────────────────────────
router.get(
  '/search',
  auth,
  [
    query('q').optional().isString(),
    query('location').optional().isString(),
    query('type').optional().isIn(['full-time', 'part-time', 'contract', 'internship']),
    query('experienceLevel').optional().isIn(['entry', 'mid', 'senior', 'lead', 'executive']),
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1, max: 50 }),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json(errorResponse('Validation failed', errors.array()));
      }

      const { q, location, type, experienceLevel } = req.query;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      // First, try to find jobs in our database
      const filter = { isActive: true };
      if (q) filter.$text = { $search: q };
      if (location) {
        const escapedLocation = location.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        filter.location = { $regex: escapedLocation, $options: 'i' };
      }
      if (type) filter.type = type;
      if (experienceLevel) filter.experienceLevel = experienceLevel;

      let dbJobs = await Job.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

      const totalDbJobs = await Job.countDocuments(filter);

      // If no DB results, fall back to agent discovery
      if (dbJobs.length === 0) {
        const profile = await CandidateProfile.findOne({ userId: req.user._id });
        const discoveryResult = await jobDiscovery.execute({
          skills: profile?.skills?.map((s) => s.name) || [],
          preferredLocations: profile?.preferredLocations || [],
          jobType: type || 'full-time',
          experienceLevel: experienceLevel || 'mid',
          searchQuery: q || '',
        });

        if (discoveryResult.success) {
          const paginatedJobs = paginate(discoveryResult.data.jobs, page, limit);
          return res.json(
            successResponse({
              jobs: paginatedJobs.items,
              pagination: paginatedJobs.pagination,
              source: 'ai_discovery',
            })
          );
        }
      }

      res.json(
        successResponse({
          jobs: dbJobs,
          pagination: {
            total: totalDbJobs,
            page,
            limit,
            pages: Math.ceil(totalDbJobs / limit),
            hasMore: page * limit < totalDbJobs,
          },
          source: 'database',
        })
      );
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// GET /api/jobs/discover
// AI-powered job discovery based on candidate profile
// ────────────────────────────────────────────
router.get('/discover', auth, async (req, res, next) => {
  try {
    const profile = await CandidateProfile.findOne({ userId: req.user._id });

    const discoveryResult = await jobDiscovery.execute({
      skills: profile?.skills?.map((s) => s.name) || [],
      preferredLocations: profile?.preferredLocations || [],
      jobType: profile?.jobPreferences?.type || 'full-time',
    });

    if (!discoveryResult.success) {
      return res.status(500).json(errorResponse('Job discovery failed'));
    }

    res.json(
      successResponse(
        {
          jobs: discoveryResult.data.jobs,
          totalFound: discoveryResult.data.totalFound,
          searchCriteria: discoveryResult.data.searchCriteria,
        },
        'Jobs discovered successfully'
      )
    );
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// GET /api/jobs/:id
// Get a single job's details
// ────────────────────────────────────────────
router.get('/:id', auth, async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json(errorResponse('Job not found'));
    }

    // Also get match score for this user
    const profile = await CandidateProfile.findOne({ userId: req.user._id });
    const matchResult = await matchScoring.execute({ profile, job });

    res.json(
      successResponse({
        job,
        matchAnalysis: matchResult.success ? matchResult.data : null,
      })
    );
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// POST /api/jobs
// Create a job (manual entry)
// ────────────────────────────────────────────
router.post('/', auth, authorize('admin'), async (req, res, next) => {
  try {
    const jobData = {
      ...req.body,
      source: 'manual',
    };

    const job = await Job.create(jobData);
    res.status(201).json(successResponse(job, 'Job created successfully'));
  } catch (error) {
    next(error);
  }
});

export default router;
