import { Router } from 'express';
import Resume from '../models/Resume.js';
import CandidateProfile from '../models/CandidateProfile.js';
import auth from '../middleware/auth.js';
import upload from '../middleware/upload.js';
import ResumeAnalyzerAgent from '../services/agents/ResumeAnalyzerAgent.js';
import ResumeTailoringAgent from '../services/agents/ResumeTailoringAgent.js';
import { successResponse, errorResponse, calculateProfileCompleteness } from '../utils/helpers.js';

const router = Router();
const resumeAnalyzer = new ResumeAnalyzerAgent({ useMock: false });
const resumeTailor = new ResumeTailoringAgent({ useMock: false });

// ────────────────────────────────────────────
// POST /api/resume/upload
// Upload + parse a resume
// ────────────────────────────────────────────
router.post('/upload', auth, upload.single('resume'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json(errorResponse('Please upload a resume file'));
    }

    const { originalname, filename, mimetype, path: filePath } = req.file;
    const title = req.body.title || originalname;

    // Determine file type
    const extMap = {
      'application/pdf': 'pdf',
      'application/msword': 'doc',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
      'text/plain': 'txt',
    };
    const fileType = extMap[mimetype] || 'pdf';

    // Upload to Cloudinary
    let fileUrl = `/uploads/${filename}`;
    if (process.env.CLOUDINARY_CLOUD_NAME) {
      const cloudinary = (await import('cloudinary')).v2;
      cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
      });
      const result = await cloudinary.uploader.upload(filePath, { resource_type: "raw" });
      fileUrl = result.secure_url;
    }

    // Parse resume using the analyzer agent (pass filePath so we can read the bytes for Gemini)
    const parseResult = await resumeAnalyzer.execute({ resumeText: `Contents of ${originalname}`, filePath, mimeType: mimetype });

    // Deactivate previous resumes
    await Resume.updateMany({ userId: req.user._id, isActive: true }, { isActive: false });

    // Get current version count
    const versionCount = await Resume.countDocuments({ userId: req.user._id });

    // Create resume record
    const resume = await Resume.create({
      userId: req.user._id,
      title,
      fileName: filename,
      fileUrl: fileUrl,
      fileType,
      parsedContent: parseResult.success ? parseResult.data : {},
      version: versionCount + 1,
      isActive: true,
      atsScore: parseResult.success ? parseResult.data.atsScore || null : null,
    });

    // Update candidate profile with parsed data if parsing succeeded
    if (parseResult.success && parseResult.data) {
      const profileUpdate = {};
      const parsed = parseResult.data;
      if (parsed.skills) profileUpdate.skills = parsed.skills;
      if (parsed.experience) profileUpdate.experience = parsed.experience;
      if (parsed.education) profileUpdate.education = parsed.education;
      if (parsed.certifications) profileUpdate.certifications = parsed.certifications;
      if (parsed.projects) profileUpdate.projects = parsed.projects;
      if (parsed.summary) profileUpdate.summary = parsed.summary;

      const profile = await CandidateProfile.findOne({ userId: req.user._id });
      if (profile) {
        Object.assign(profile, profileUpdate);
        profile.profileCompleteness = calculateProfileCompleteness(profile);
        await profile.save();
      }
    }

    res.status(201).json(
      successResponse(
        {
          resume,
          parseResult: parseResult.success ? parseResult.data : null,
        },
        'Resume uploaded and parsed successfully'
      )
    );
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// POST /api/resume/:id/parse
// Re-parse an existing resume
// ────────────────────────────────────────────
router.post('/:id/parse', auth, async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) {
      return res.status(404).json(errorResponse('Resume not found'));
    }

    const parseResult = await resumeAnalyzer.execute({
      resumeText: `Contents of ${resume.fileName}`,
    });

    if (parseResult.success) {
      resume.parsedContent = parseResult.data;
      resume.atsScore = parseResult.data.atsScore || resume.atsScore;
      await resume.save();
    }

    res.json(
      successResponse(
        { resume, parseResult: parseResult.data },
        'Resume parsed successfully'
      )
    );
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// POST /api/resume/:id/tailor
// Tailor resume for a specific job
// ────────────────────────────────────────────
router.post('/:id/tailor', auth, async (req, res, next) => {
  try {
    const { jobId, jobTitle, company } = req.body;
    if (!jobTitle || !company) {
      return res.status(400).json(errorResponse('jobTitle and company are required'));
    }

    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) {
      return res.status(404).json(errorResponse('Resume not found'));
    }

    const tailorResult = await resumeTailor.execute({
      resume: resume.parsedContent,
      job: { jobId, jobTitle, company },
    });

    if (tailorResult.success) {
      // Create a new tailored version
      const versionCount = await Resume.countDocuments({ userId: req.user._id });

      const tailoredResume = await Resume.create({
        userId: req.user._id,
        title: `${resume.title} — Tailored for ${company}`,
        fileName: resume.fileName,
        fileUrl: resume.fileUrl,
        fileType: resume.fileType,
        parsedContent: { ...resume.parsedContent, tailored: tailorResult.data },
        version: versionCount + 1,
        isActive: false,
        tailoredFor: { jobId: jobId || null, jobTitle, company },
        atsScore: tailorResult.data.atsScore || null,
      });

      res.status(201).json(
        successResponse(
          { tailoredResume, tailorResult: tailorResult.data },
          'Resume tailored successfully'
        )
      );
    } else {
      res.status(500).json(errorResponse('Failed to tailor resume'));
    }
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// GET /api/resume
// List all resumes for the current user
// ────────────────────────────────────────────
router.get('/', auth, async (req, res, next) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(successResponse(resumes));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// GET /api/resume/:id
// Get a single resume
// ────────────────────────────────────────────
router.get('/:id', auth, async (req, res, next) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) {
      return res.status(404).json(errorResponse('Resume not found'));
    }
    res.json(successResponse(resume));
  } catch (error) {
    next(error);
  }
});

// ────────────────────────────────────────────
// DELETE /api/resume/:id
// Delete a resume
// ────────────────────────────────────────────
router.delete('/:id', auth, async (req, res, next) => {
  try {
    const resume = await Resume.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!resume) {
      return res.status(404).json(errorResponse('Resume not found'));
    }
    res.json(successResponse(null, 'Resume deleted successfully'));
  } catch (error) {
    next(error);
  }
});

export default router;
