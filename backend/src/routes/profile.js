import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import CandidateProfile from '../models/CandidateProfile.js';
import auth from '../middleware/auth.js';
import { successResponse, errorResponse, calculateProfileCompleteness } from '../utils/helpers.js';

const router = Router();

// ────────────────────────────────────────────
// GET /api/profile
// ────────────────────────────────────────────
router.get('/', auth, async (req, res, next) => {
  try {
    let profile = await CandidateProfile.findOne({ userId: req.user._id }).populate(
      'userId',
      'name email avatar'
    );

    if (!profile) {
      profile = await CandidateProfile.create({ userId: req.user._id });
      profile = await CandidateProfile.findById(profile._id).populate(
        'userId',
        'name email avatar'
      );
    }

    res.json(successResponse(profile));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// PUT /api/profile
// ────────────────────────────────────────────
router.put(
  '/',
  auth,
  [
    body('summary').optional().isString(),
    body('skills').optional().isArray(),
    body('experience').optional().isArray(),
    body('education').optional().isArray(),
    body('certifications').optional().isArray(),
    body('projects').optional().isArray(),
    body('domainExpertise').optional().isArray(),
    body('preferredLocations').optional().isArray(),
    body('expectedSalary').optional().isObject(),
    body('jobPreferences').optional().isObject(),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json(errorResponse('Validation failed', errors.array()));
      }

      const allowedFields = [
        'summary',
        'skills',
        'experience',
        'education',
        'certifications',
        'projects',
        'domainExpertise',
        'preferredLocations',
        'expectedSalary',
        'jobPreferences',
      ];

      const updates = {};
      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updates[field] = req.body[field];
        }
      }

      let profile = await CandidateProfile.findOne({ userId: req.user._id });

      if (!profile) {
        profile = await CandidateProfile.create({ userId: req.user._id, ...updates });
      } else {
        Object.assign(profile, updates);
      }

      // Recalculate profile completeness
      profile.profileCompleteness = calculateProfileCompleteness(profile);

      await profile.save();

      profile = await CandidateProfile.findById(profile._id).populate(
        'userId',
        'name email avatar'
      );

      res.json(successResponse(profile, 'Profile updated successfully'));
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// GET /api/profile/dashboard
// ────────────────────────────────────────────
router.get('/dashboard', auth, async (req, res, next) => {
  try {
    const userId = req.user._id;
    
    // Lazy import models to avoid circular dependencies if any, or just import at top.
    // Actually we need Application, InterviewSession models.
    const Application = (await import('../models/Application.js')).default;
    const InterviewSession = (await import('../models/InterviewSession.js')).default;
    const ActivityLog = (await import('../models/ActivityLog.js')).default;

    const apps = await Application.find({ userId });
    const interviews = await InterviewSession.find({ userId });
    
    const dashboardStats = {
      applications: {
        value: apps.length.toString(),
        change: "+0%",
        period: "vs last week"
      },
      interviews: {
        value: interviews.length.toString(),
        change: "+0%",
        period: "vs last week"
      },
      offers: {
        value: apps.filter(a => a.status === 'offer_received').length.toString(),
        change: "+0%",
        period: "vs last week"
      },
      matchScore: {
        value: "85%", // Placeholder for now
        change: "+0%",
        period: "vs last week"
      }
    };

    const recentActivity = await ActivityLog.find({ userId }).sort({ createdAt: -1 }).limit(8);

    res.json(successResponse({
      dashboardStats,
      recentActivity: recentActivity.map(a => ({
        id: a._id.toString(),
        type: a.agentType || 'application',
        message: a.action,
        time: new Date(a.createdAt).toLocaleDateString(),
        icon: 'sparkles'
      }))
    }));
  } catch (error) {
    next(error);
  }
});

export default router;
