import mongoose from 'mongoose';

const interviewSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      default: null,
    },
    type: {
      type: String,
      enum: ['technical', 'behavioral', 'mixed', 'company_specific'],
      default: 'mixed',
    },
    questions: [
      {
        question: { type: String, required: true },
        expectedAnswer: { type: String, default: '' },
        userAnswer: { type: String, default: '' },
        score: { type: Number, min: 0, max: 100, default: null },
        feedback: { type: String, default: '' },
      },
    ],
    overallScore: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
    overallFeedback: {
      type: String,
      default: '',
    },
    duration: {
      type: Number, // in minutes
      default: 0,
    },
    status: {
      type: String,
      enum: ['in_progress', 'completed'],
      default: 'in_progress',
    },
  },
  {
    timestamps: true,
  }
);

interviewSessionSchema.index({ userId: 1, status: 1 });

const InterviewSession = mongoose.model('InterviewSession', interviewSessionSchema);
export default InterviewSession;
