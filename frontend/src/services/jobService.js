import { apiRequest, USE_MOCK_DATA } from './api';

export async function fetchJobs(filters = {}, localJobs = []) {
  if (!USE_MOCK_DATA) {
    const params = new URLSearchParams(filters);
    return apiRequest(`/jobs?${params.toString()}`);
  }

  const query = (filters.search || '').trim().toLowerCase();
  return localJobs.filter((job) => {
    if (!job.isActive || (job.status && job.status !== 'Published')) return false;
    if (query) {
      const haystack = `${job.title} ${job.company} ${job.location} ${job.skills.join(' ')}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (filters.category && filters.category !== 'All' && job.category !== filters.category) {
      return false;
    }
    if (filters.workMode && filters.workMode !== 'All' && job.workMode !== filters.workMode) {
      return false;
    }
    if (filters.experienceLevel && filters.experienceLevel !== 'All' && job.experienceLevel !== filters.experienceLevel) {
      return false;
    }
    if (filters.source && filters.source !== 'All' && job.source !== filters.source) {
      return false;
    }
    if (filters.location && filters.location !== 'All') {
      if (!job.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }
    }
    if (filters.recentOnly && !job.isRecentlyPosted) {
      return false;
    }
    return true;
  });
}

export function computeJobMatch(job, candidate) {
  const candidateSkillNames = (candidate?.skills || []).map((s) => s.name.toLowerCase());
  const matchingSkills = [];
  const missingSkills = [];

  job.skills.forEach((reqSkill) => {
    const normalized = reqSkill.toLowerCase();
    const matched = candidateSkillNames.some(
      (cs) => cs === normalized || cs.includes(normalized) || normalized.includes(cs)
    );
    if (matched) {
      matchingSkills.push(reqSkill);
    } else {
      missingSkills.push(reqSkill);
    }
  });

  const skillRatio = job.skills.length > 0 ? matchingSkills.length / job.skills.length : 0;

  const preferredFields = (candidate?.preferredFields || []).map((f) => f.toLowerCase());
  const categoryNorm = (job.category || '').toLowerCase();
  const fieldMatch = preferredFields.some((pf) => {
    const stem = pf.replace(' development', '').replace(' computing', '').trim();
    return categoryNorm.includes(stem);
  });
  const fieldBonus = fieldMatch ? 16 : 4;

  const locationMatch = (candidate?.preferences?.preferredLocations || []).some((loc) =>
    job.location.toLowerCase().includes(loc.toLowerCase().split(' ')[0])
  );
  const locationBonus = locationMatch || job.workMode === 'Remote' ? 10 : 0;

  const rawScore = Math.round(skillRatio * 74 + fieldBonus + locationBonus);
  const matchPercentage = Math.max(38, Math.min(97, rawScore));

  let matchReason = '';
  if (matchingSkills.length >= 4 && fieldMatch) {
    matchReason = `Strong overlap across ${matchingSkills.slice(0, 3).join(', ')} and aligned with your preferred technical field.`;
  } else if (matchingSkills.length >= 3) {
    matchReason = `Matches ${matchingSkills.length} of ${job.skills.length} core skills (${matchingSkills.slice(0, 3).join(', ')})${locationMatch ? ' in your preferred city' : ''}.`;
  } else if (missingSkills.length > 0) {
    matchReason = `Good stretch opportunity — build ${missingSkills.slice(0, 2).join(' and ')} to raise fit above 80%.`;
  } else {
    matchReason = 'Aligned with your technical focus.';
  }

  return {
    matchPercentage,
    matchingSkills,
    missingSkills,
    matchReason
  };
}
