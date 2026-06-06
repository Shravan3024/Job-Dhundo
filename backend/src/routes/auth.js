import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import CandidateProfile from '../models/CandidateProfile.js';
import auth from '../middleware/auth.js';
import { successResponse, errorResponse } from '../utils/helpers.js';

const router = Router();

// ────────────────────────────────────────────
// POST /api/auth/register
// ────────────────────────────────────────────
router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json(errorResponse('Validation failed', errors.array()));
      }

      const { name, email, password } = req.body;

      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json(errorResponse('User already exists with this email'));
      }

      // Create user
      const user = await User.create({ name, email, password });

      // Create empty candidate profile
      await CandidateProfile.create({ userId: user._id });

      // Generate token
      const token = user.generateToken();

      res.status(201).json(
        successResponse(
          {
            user: {
              id: user._id,
              name: user.name,
              email: user.email,
              role: user.role,
              avatar: user.avatar,
            },
            token,
          },
          'Registration successful'
        )
      );
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// POST /api/auth/login
// ────────────────────────────────────────────
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json(errorResponse('Validation failed', errors.array()));
      }

      const { email, password } = req.body;

      // Find user and include password field
      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        return res.status(401).json(errorResponse('Invalid email or password'));
      }

      // Check password
      const isMatch = await user.matchPassword(password);
      if (!isMatch) {
        return res.status(401).json(errorResponse('Invalid email or password'));
      }

      // Update last login
      user.lastLogin = new Date();
      await user.save();

      const token = user.generateToken();

      // Set cookie
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.json(
        successResponse(
          {
            user: {
              id: user._id,
              name: user.name,
              email: user.email,
              role: user.role,
              avatar: user.avatar,
              lastLogin: user.lastLogin,
            },
            token,
          },
          'Login successful'
        )
      );
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// GET /api/auth/me
// ────────────────────────────────────────────
router.get('/me', auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    res.json(
      successResponse({
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        isVerified: user.isVerified,
        lastLogin: user.lastLogin,
        createdAt: user.createdAt,
      })
    );
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// POST /api/auth/google
// ────────────────────────────────────────────
router.post(
  '/google',
  [body('googleId').notEmpty(), body('email').isEmail(), body('name').notEmpty()],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json(errorResponse('Validation failed', errors.array()));
      }

      const { googleId, email, name, avatar } = req.body;

      // Find or create user
      let user = await User.findOne({ $or: [{ googleId }, { email }] });

      if (user) {
        // Link Google account if not already linked
        if (!user.googleId) {
          user.googleId = googleId;
          if (avatar) user.avatar = avatar;
        }
        user.lastLogin = new Date();
        await user.save();
      } else {
        user = await User.create({
          name,
          email,
          googleId,
          avatar: avatar || null,
          isVerified: true,
        });
        // Create empty candidate profile
        await CandidateProfile.create({ userId: user._id });
      }

      const token = user.generateToken();

      res.json(
        successResponse(
          {
            user: {
              id: user._id,
              name: user.name,
              email: user.email,
              role: user.role,
              avatar: user.avatar,
            },
            token,
          },
          'Google authentication successful'
        )
      );
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// POST /api/auth/logout
// ────────────────────────────────────────────
router.post('/logout', auth, (_req, res) => {
  res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
  res.json(successResponse(null, 'Logged out successfully'));
});

export default router;
