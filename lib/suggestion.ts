export function generateSuggestions(
  missingSkills: string[],
  skillDictionary: any[]
) {
  const suggestions: string[] = [];

  for (const skill of missingSkills) {
    const skillData = skillDictionary.find(s => s.name === skill);

    if (!skillData) continue;

    if (skillData.weight >= 3) {
      suggestions.push(
        `Critical skill missing: ${skill}. This is a core requirement.`
      );
    } else if (skillData.weight === 2) {
      suggestions.push(
        `Important skill missing: ${skill}. Consider strengthening this area.`
      );
    } else {
      suggestions.push(
        `Nice to have skill missing: ${skill}.`
      );
    }
  }

  return suggestions;
}
