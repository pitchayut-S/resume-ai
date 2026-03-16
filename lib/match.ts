export function calculateMatchScore(
  resumeSkills: any[],
  jobSkills: any[]
) {
  const totalWeight = jobSkills.reduce(
    (sum, skill) => sum + skill.weight,
    0
  );

  const matched = jobSkills.filter(jobSkill =>
    resumeSkills.some(resumeSkill => resumeSkill.name === jobSkill.name)
  );

  const matchedWeight = matched.reduce(
    (sum, skill) => sum + skill.weight,
    0
  );

  const missing = jobSkills.filter(jobSkill =>
    !resumeSkills.some(resumeSkill => resumeSkill.name === jobSkill.name)
  );

  let score =
    totalWeight === 0
      ? 0
      : Math.round((matchedWeight / totalWeight) * 100);
      

  const missingCore = missing.filter(skill => skill.weight >= 3 );

  if (missingCore.length > 0) {
    score = Math.max(0, score - 20);
  }

  return {
    score,
    matched: matched.map(s => s.name),
    missing: missing.map(s => s.name),
  };
}
