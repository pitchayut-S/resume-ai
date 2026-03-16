export const SKILL_DICTIONARY = [
  {
    name: "react",
    weight: 3,
    aliases: ["react.js", "reactjs"]
  },
  {
    name: "node",
    weight: 3,
    aliases: ["nodejs", "node.js"],
    impact: "Essential for backend development."
  },
  {
    name: "postgresql",
    weight: 2,
    aliases: ["postgres"]
  },
  {
    name: "docker",
    weight: 1,
    aliases: [],
    impact: "Improves DevOps and deployment capability."
  }
];



export function extractSkills(text: string) {
  const normalized = text.toLowerCase();

  return SKILL_DICTIONARY.filter(skill => {
    if (normalized.includes(skill.name)) return true;

    return skill.aliases.some(alias =>
      normalized.includes(alias)
    );
  });
}
