import crypto from 'crypto';

/**
 * Generate a unique workflow ID for agent orchestration tracking.
 */
export const generateWorkflowId = () => {
  return `wf_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
};

/**
 * Build a standardized success response object.
 */
export const successResponse = (data, message = 'Success') => {
  return {
    success: true,
    message,
    data,
  };
};

/**
 * Build a standardized error response object.
 */
export const errorResponse = (message = 'Something went wrong', errors = null) => {
  const response = {
    success: false,
    message,
  };
  if (errors) response.errors = errors;
  return response;
};

/**
 * Calculate profile completeness percentage from a candidate profile document.
 */
export const calculateProfileCompleteness = (profile) => {
  let score = 0;
  const weights = {
    summary: 10,
    skills: 20,
    experience: 25,
    education: 15,
    certifications: 5,
    projects: 10,
    domainExpertise: 5,
    preferredLocations: 5,
    expectedSalary: 2,
    jobPreferences: 3,
  };

  if (profile.summary) score += weights.summary;
  if (profile.skills?.length > 0) score += weights.skills;
  if (profile.experience?.length > 0) score += weights.experience;
  if (profile.education?.length > 0) score += weights.education;
  if (profile.certifications?.length > 0) score += weights.certifications;
  if (profile.projects?.length > 0) score += weights.projects;
  if (profile.domainExpertise?.length > 0) score += weights.domainExpertise;
  if (profile.preferredLocations?.length > 0) score += weights.preferredLocations;
  if (profile.expectedSalary?.min) score += weights.expectedSalary;
  if (profile.jobPreferences?.type) score += weights.jobPreferences;

  return score;
};

/**
 * Pause execution for a given number of milliseconds.
 * Useful for simulating agent processing time.
 */
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Paginate an array of items.
 */
export const paginate = (items, page = 1, limit = 10) => {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedItems = items.slice(startIndex, endIndex);

  return {
    items: paginatedItems,
    pagination: {
      total: items.length,
      page,
      limit,
      pages: Math.ceil(items.length / limit),
      hasMore: endIndex < items.length,
    },
  };
};
