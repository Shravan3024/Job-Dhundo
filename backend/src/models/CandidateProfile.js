import mongoose from 'mongoose';

const candidateProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    summary: {
      type: String,
      default: '',
    },
    skills: [
      {
        name: { type: String, required: true },
        level: {
          type: String,
          enum: ['beginner', 'intermediate', 'advanced', 'expert'],
          default: 'intermediate',
        },
        yearsOfExperience: { type: Number, default: 0 },
      },
    ],
    experience: [
      {
        title: { type: String, required: true },
        company: { type: String, required: true },
        location: { type: String, default: '' },
        startDate: { type: Date },
        endDate: { type: Date },
        current: { type: Boolean, default: false },
        description: { type: String, default: '' },
        highlights: [String],
      },
    ],
    education: [
      {
        degree: { type: String, required: true },
        institution: { type: String, required: true },
        field: { type: String, default: '' },
        startDate: { type: Date },
        endDate: { type: Date },
        gpa: { type: Number },
      },
    ],
    certifications: [
      {
        name: { type: String, required: true },
        issuer: { type: String, default: '' },
        date: { type: Date },
        expiryDate: { type: Date },
        credentialId: { type: String, default: '' },
      },
    ],
    projects: [
      {
        name: { type: String, required: true },
        description: { type: String, default: '' },
        technologies: [String],
        url: { type: String, default: '' },
        highlights: [String],
      },
    ],
    domainExpertise: [String],
    preferredLocations: [String],
    expectedSalary: {
      min: { type: Number },
      max: { type: Number },
      currency: { type: String, default: 'INR' },
    },
    jobPreferences: {
      type: {
        type: String,
        enum: ['full-time', 'part-time', 'contract'],
        default: 'full-time',
      },
      remote: { type: Boolean, default: false },
      willingToRelocate: { type: Boolean, default: false },
    },
    profileCompleteness: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const CandidateProfile = mongoose.model('CandidateProfile', candidateProfileSchema);
export default CandidateProfile;
