import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import InterviewSession from '../models/InterviewSession.js';
import auth from '../middleware/auth.js';
import InterviewCoachAgent from '../services/agents/InterviewCoachAgent.js';
import { successResponse, errorResponse } from '../utils/helpers.js';

const router = Router();
const interviewCoach = new InterviewCoachAgent({ useMock: false });

// ────────────────────────────────────────────
// POST /api/interview/start
// Start a new interview practice session
// ────────────────────────────────────────────
router.post(
  '/start',
  auth,
  [
    body('type')
      .optional()
      .isIn(['technical', 'behavioral', 'mixed', 'company_specific'])
      .withMessage('Invalid interview type'),
    body('jobId').optional().isString(),
    body('count').optional().isInt({ min: 1, max: 20 }),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json(errorResponse('Validation failed', errors.array()));
      }

      const { type, jobId, count } = req.body;
      const sessionType = type || 'mixed';

      // Generate questions
      const result = await interviewCoach.execute({
        job: jobId ? { _id: jobId } : null,
        type: sessionType,
        count: count || 5,
      });

      if (!result.success) {
        return res.status(500).json(errorResponse('Failed to generate interview questions'));
      }

      // Create session in database
      const session = await InterviewSession.create({
        userId: req.user._id,
        jobId: jobId || null,
        type: sessionType,
        questions: result.data.questions,
        status: 'in_progress',
        duration: 0,
      });

      res.status(201).json(
        successResponse(
          {
            session,
            estimatedDuration: result.data.estimatedDuration,
          },
          'Interview session started'
        )
      );
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// GET /api/interview/sessions
// List all interview sessions for the user
// ────────────────────────────────────────────
router.get('/sessions', auth, async (req, res, next) => {
  try {
    const sessions = await InterviewSession.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select('-questions.expectedAnswer'); // Don't leak expected answers in list view

    res.json(successResponse(sessions));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// GET /api/interview/sessions/:id
// Get a specific session with all questions
// ────────────────────────────────────────────
router.get('/sessions/:id', auth, async (req, res, next) => {
  try {
    const session = await InterviewSession.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!session) {
      return res.status(404).json(errorResponse('Interview session not found'));
    }

    res.json(successResponse(session));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// GET /api/interview/sessions/:id/questions
// Get questions for a session (without expected answers for in-progress sessions)
// ────────────────────────────────────────────
router.get('/sessions/:id/questions', auth, async (req, res, next) => {
  try {
    const session = await InterviewSession.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!session) {
      return res.status(404).json(errorResponse('Interview session not found'));
    }

    // Hide expected answers for in-progress sessions
    const questions = session.questions.map((q, index) => ({
      index,
      question: q.question,
      category: q.category,
      difficulty: q.difficulty,
      userAnswer: q.userAnswer,
      score: q.score,
      feedback: q.feedback,
      // Only show expected answer if session is completed or question is answered
      ...(session.status === 'completed' || q.userAnswer
        ? { expectedAnswer: q.expectedAnswer }
        : {}),
    }));

    res.json(
      successResponse({
        sessionId: session._id,
        type: session.type,
        status: session.status,
        questions,
        totalQuestions: questions.length,
        answeredCount: questions.filter((q) => q.userAnswer).length,
      })
    );
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// POST /api/interview/sessions/:id/answer
// Submit an answer for a question
// ────────────────────────────────────────────
router.post(
  '/sessions/:id/answer',
  auth,
  [
    body('questionIndex').isInt({ min: 0 }).withMessage('Question index is required'),
    body('answer').notEmpty().withMessage('Answer is required'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json(errorResponse('Validation failed', errors.array()));
      }

      const session = await InterviewSession.findOne({
        _id: req.params.id,
        userId: req.user._id,
      });

      if (!session) {
        return res.status(404).json(errorResponse('Interview session not found'));
      }

      if (session.status === 'completed') {
        return res.status(400).json(errorResponse('This session is already completed'));
      }

      const { questionIndex, answer } = req.body;

      if (questionIndex >= session.questions.length) {
        return res.status(400).json(errorResponse('Invalid question index'));
      }

      // Evaluate the answer
      const evaluation = await interviewCoach.evaluateAnswerMock({
        question: session.questions[questionIndex].question,
        expectedAnswer: session.questions[questionIndex].expectedAnswer,
        userAnswer: answer,
      });

      // Update the question
      session.questions[questionIndex].userAnswer = answer;
      session.questions[questionIndex].score = evaluation.score;
      session.questions[questionIndex].feedback = evaluation.feedback;

      // Check if all questions are answered
      const allAnswered = session.questions.every((q) => q.userAnswer);
      if (allAnswered) {
        session.status = 'completed';

        // Calculate overall score
        const scores = session.questions.map((q) => q.score).filter((s) => s !== null);
        session.overallScore = Math.round(
          scores.reduce((sum, s) => sum + s, 0) / scores.length
        );

        // Generate overall feedback
        if (session.overallScore >= 80) {
          session.overallFeedback =
            'Excellent performance! You demonstrated strong knowledge and communication skills across all questions. You are well-prepared for real interviews.';
        } else if (session.overallScore >= 60) {
          session.overallFeedback =
            'Good performance with solid fundamentals. Focus on adding more specific examples and metrics to your answers. Practice structuring your responses using the STAR method.';
        } else {
          session.overallFeedback =
            'There is room for improvement. Review the feedback for each question and practice articulating your thoughts more clearly. Consider reviewing key technical concepts and preparing specific examples from your experience.';
        }
      }

      await session.save();

      res.json(
        successResponse(
          {
            questionIndex,
            evaluation,
            sessionStatus: session.status,
            ...(allAnswered
              ? {
                  overallScore: session.overallScore,
                  overallFeedback: session.overallFeedback,
                }
              : {}),
          },
          'Answer submitted and evaluated'
        )
      );
    } catch (error) {
      next(error);
    }
  }
);

// ────────────────────────────────────────────
// GET /api/interview/sessions/:id/feedback
// Get overall feedback for a completed session
// ────────────────────────────────────────────
router.get('/sessions/:id/feedback', auth, async (req, res, next) => {
  try {
    const session = await InterviewSession.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!session) {
      return res.status(404).json(errorResponse('Interview session not found'));
    }

    if (session.status !== 'completed') {
      return res
        .status(400)
        .json(errorResponse('Session is not yet completed. Answer all questions first.'));
    }

    const questionBreakdown = session.questions.map((q, i) => ({
      index: i,
      question: q.question,
      score: q.score,
      feedback: q.feedback,
    }));

    res.json(
      successResponse({
        sessionId: session._id,
        type: session.type,
        overallScore: session.overallScore,
        overallFeedback: session.overallFeedback,
        questionBreakdown,
        completedAt: session.updatedAt,
      })
    );
  } catch (error) {
    next(error);
  }
});

export default router;
