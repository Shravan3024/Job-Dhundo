import mongoose from 'mongoose';

const skillAssessmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    targetJobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      default: null,
    },
    matchedSkills: [
      {
        skill: { type: String, required: true },
        proficiency: {
          type: String,
          enum: ['beginner', 'intermediate', 'advanced', 'expert'],
          default: 'intermediate',
        },
      },
    ],
    missingSkills: [
      {
        skill: { type: String, required: true },
        importance: {
          type: String,
          enum: ['critical', 'recommended', 'nice_to_have'],
          default: 'recommended',
        },
        learningResources: [
          {
            title: { type: String },
            url: { type: String },
            type: { type: String }, // course, article, video, book
            estimatedTime: { type: String }, // e.g., "4 hours", "2 weeks"
          },
        ],
      },
    ],
    overallReadiness: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    recommendations: [String],
    roadmap: [
      {
        phase: { type: String },
        duration: { type: String },
        skills: [String],
        milestones: [String],
      },
    ],
  },
  {
    timestamps: true,
  }
);

skillAssessmentSchema.index({ userId: 1, targetJobId: 1 });

const SkillAssessment = mongoose.model('SkillAssessment', skillAssessmentSchema);
export default SkillAssessment;
