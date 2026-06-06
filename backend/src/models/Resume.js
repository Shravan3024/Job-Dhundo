import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Resume title is required'],
      trim: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    fileUrl: {
      type: String,
      default: '',
    },
    fileType: {
      type: String,
      enum: ['pdf', 'docx', 'doc', 'txt'],
      default: 'pdf',
    },
    parsedContent: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    version: {
      type: Number,
      default: 1,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    tailoredFor: {
      jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', default: null },
      jobTitle: { type: String, default: '' },
      company: { type: String, default: '' },
    },
    atsScore: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient querying
resumeSchema.index({ userId: 1, isActive: 1 });

const Resume = mongoose.model('Resume', resumeSchema);
export default Resume;
