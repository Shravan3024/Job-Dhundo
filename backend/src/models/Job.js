import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    companyLogo: {
      type: String,
      default: null,
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
    },
    requirements: [String],
    responsibilities: [String],
    skills: [String],
    location: {
      type: String,
      default: 'Remote',
    },
    type: {
      type: String,
      enum: ['full-time', 'part-time', 'contract', 'internship'],
      default: 'full-time',
    },
    experienceLevel: {
      type: String,
      enum: ['entry', 'mid', 'senior', 'lead', 'executive'],
      default: 'mid',
    },
    salary: {
      min: { type: Number },
      max: { type: Number },
      currency: { type: String, default: 'INR' },
    },
    applicationDeadline: {
      type: Date,
      default: null,
    },
    source: {
      type: String,
      enum: ['manual', 'discovered', 'api'],
      default: 'discovered',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Text index for search
jobSchema.index({ title: 'text', company: 'text', description: 'text', skills: 'text' });

const Job = mongoose.model('Job', jobSchema);
export default Job;
