import { Router } from 'express';
import { body, query, validationResult } from 'express-validator';
import Application from '../models/Application.js';
import auth from '../middleware/auth.js';
import { successResponse, errorResponse } from '../utils/helpers.js';

const router = Router();

// ────────────────────────────────────────────
// POST /api/applications
// Create a new application
// ────────────────────────────────────────────
router.post(
  '/',
  auth,
  [
    body('jobId').notEmpty().withMessage('Job ID is required'),
    body('resumeId').optional().isString(),
    body('coverLetterId').optional().isString(),
    body('notes').optional().isString(),
    body('matchScore').optional().isNumeric(),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json(errorResponse('Validation failed', errors.array()));
      }

      const { jobId, resumeId, coverLetterId, notes, matchScore } = req.body;

      // Check for duplicate application
      const existing = await Application.findOne({ userId: req.user._id, jobId });
      if (existing) {
        return res.status(400).json(errorResponse('You have already applied to this job'));
      }

      const application = await Application.create({
        userId: req.user._id,
        jobId,
        resumeId: resumeId || null,
        coverLetterId: coverLetterId || null,
        status: 'applied',
        appliedDate: new Date(),
        notes: notes || '',
        matchScore: matchScore || null,
        timeline: [
          { status: 'applied', date: new Date(), note: 'Application submitted' },
        ],
      });

      const populated = await Application.findById(application._id)
        .populate('jobId')
        .populate('resumeId');

      res.status(201).json(successResponse(populated, 'Application submitted successfully'));
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// GET /api/applications
// List user's applications with optional filters
// ────────────────────────────────────────────
router.get(
  '/',
  auth,
  [
    query('status').optional().isString(),
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1, max: 50 }),
    query('sort').optional().isIn(['createdAt', '-createdAt', 'matchScore', '-matchScore']),
  ],
  async (req, res, next) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const sortField = req.query.sort || '-createdAt';

      const filter = { userId: req.user._id };
      if (req.query.status) filter.status = req.query.status;

      const total = await Application.countDocuments(filter);
      const applications = await Application.find(filter)
        .populate('jobId')
        .populate('resumeId', 'title fileName atsScore')
        .sort(sortField)
        .skip((page - 1) * limit)
        .limit(limit);

      res.json(
        successResponse({
          applications,
          pagination: {
            total,
            page,
            limit,
            pages: Math.ceil(total / limit),
            hasMore: page * limit < total,
          },
        })
      );
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// GET /api/applications/kanban
// Get applications grouped by status for a Kanban board
// ────────────────────────────────────────────
router.get('/kanban', auth, async (req, res, next) => {
  try {
    const applications = await Application.find({ userId: req.user._id })
      .populate('jobId', 'title company companyLogo location type')
      .sort({ lastUpdated: -1 });

    const statuses = [
      'saved',
      'applied',
      'under_review',
      'interview_scheduled',
      'interviewed',
      'offer_received',
      'rejected',
      'withdrawn',
    ];

    const kanban = {};
    for (const status of statuses) {
      kanban[status] = applications.filter((app) => app.status === status);
    }

    const stats = {
      total: applications.length,
      byStatus: {},
    };
    for (const status of statuses) {
      stats.byStatus[status] = kanban[status].length;
    }

    res.json(successResponse({ kanban, stats }));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// GET /api/applications/:id
// Get a single application
// ────────────────────────────────────────────
router.get('/:id', auth, async (req, res, next) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      userId: req.user._id,
    })
      .populate('jobId')
      .populate('resumeId');

    if (!application) {
      return res.status(404).json(errorResponse('Application not found'));
    }

    res.json(successResponse(application));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// PUT /api/applications/:id/status
// Update application status
// ────────────────────────────────────────────
router.put(
  '/:id/status',
  auth,
  [
    body('status')
      .isIn([
        'saved',
        'applied',
        'under_review',
        'interview_scheduled',
        'interviewed',
        'offer_received',
        'rejected',
        'withdrawn',
      ])
      .withMessage('Invalid status'),
    body('note').optional().isString(),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json(errorResponse('Validation failed', errors.array()));
      }

      const application = await Application.findOne({
        _id: req.params.id,
        userId: req.user._id,
      });

      if (!application) {
        return res.status(404).json(errorResponse('Application not found'));
      }

      const { status, note } = req.body;
      application.status = status;
      application.lastUpdated = new Date();
      application.timeline.push({
        status,
        date: new Date(),
        note: note || `Status updated to ${status}`,
      });

      await application.save();

      res.json(successResponse(application, 'Application status updated'));
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// DELETE /api/applications/:id
// Delete / withdraw an application
// ────────────────────────────────────────────
router.delete('/:id', auth, async (req, res, next) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!application) {
      return res.status(404).json(errorResponse('Application not found'));
    }

    res.json(successResponse(null, 'Application deleted'));
  } catch (error) {
    next(error);
  }
});

export default router;
