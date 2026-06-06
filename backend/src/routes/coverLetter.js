import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import auth from '../middleware/auth.js';
import CandidateProfile from '../models/CandidateProfile.js';
import CoverLetterAgent from '../services/agents/CoverLetterAgent.js';
import { successResponse, errorResponse } from '../utils/helpers.js';

const router = Router();
const coverLetterAgent = new CoverLetterAgent();

// In-memory store for generated cover letters (per user)
const coverLetterStore = new Map();

// ────────────────────────────────────────────
// POST /api/cover-letter/generate
// Generate a cover letter for a specific job
// ────────────────────────────────────────────
router.post(
  '/generate',
  auth,
  [
    body('jobTitle').notEmpty().withMessage('Job title is required'),
    body('company').notEmpty().withMessage('Company name is required'),
    body('jobDescription').optional().isString(),
    body('tone').optional().isIn(['professional', 'casual', 'enthusiastic']),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json(errorResponse('Validation failed', errors.array()));
      }

      const { jobTitle, company, jobDescription, tone } = req.body;

      // Get candidate profile
      const profile = await CandidateProfile.findOne({ userId: req.user._id });

      const result = await coverLetterAgent.execute({
        profile: profile || {},
        job: { title: jobTitle, company, description: jobDescription || '' },
        tone: tone || 'professional',
      });

      if (!result.success) {
        return res.status(500).json(errorResponse('Failed to generate cover letter'));
      }

      // Store the cover letter
      const coverId = `cl_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const coverLetterDoc = {
        id: coverId,
        userId: req.user._id.toString(),
        jobTitle,
        company,
        tone: tone || 'professional',
        coverLetter: result.data.coverLetter,
        metadata: result.data.metadata,
        createdAt: new Date().toISOString(),
      };

      // Append to user's cover letters
      const userKey = req.user._id.toString();
      if (!coverLetterStore.has(userKey)) {
        coverLetterStore.set(userKey, []);
      }
      coverLetterStore.get(userKey).push(coverLetterDoc);

      res.status(201).json(
        successResponse(coverLetterDoc, 'Cover letter generated successfully')
      );
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// GET /api/cover-letter
// List all cover letters for the user
// ────────────────────────────────────────────
router.get('/', auth, async (req, res, next) => {
  try {
    const userKey = req.user._id.toString();
    const coverLetters = coverLetterStore.get(userKey) || [];

    res.json(
      successResponse({
        coverLetters: coverLetters.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        ),
        total: coverLetters.length,
      })
    );
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// GET /api/cover-letter/:id
// Get a specific cover letter
// ────────────────────────────────────────────
router.get('/:id', auth, async (req, res, next) => {
  try {
    const userKey = req.user._id.toString();
    const coverLetters = coverLetterStore.get(userKey) || [];
    const coverLetter = coverLetters.find((cl) => cl.id === req.params.id);

    if (!coverLetter) {
      return res.status(404).json(errorResponse('Cover letter not found'));
    }

    res.json(successResponse(coverLetter));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// DELETE /api/cover-letter/:id
// Delete a cover letter
// ────────────────────────────────────────────
router.delete('/:id', auth, async (req, res, next) => {
  try {
    const userKey = req.user._id.toString();
    const coverLetters = coverLetterStore.get(userKey) || [];
    const index = coverLetters.findIndex((cl) => cl.id === req.params.id);

    if (index === -1) {
      return res.status(404).json(errorResponse('Cover letter not found'));
    }

    coverLetters.splice(index, 1);
    res.json(successResponse(null, 'Cover letter deleted'));
  } catch (error) {
    next(error);
  }
});

export default router;
