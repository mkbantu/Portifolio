const levelColors = {
  Advanced: 'bg-green-500',
  Intermediate: 'bg-yellow-500',
  Beginner: 'bg-blue'
};

const categoryIcons = {
  Frontend: '🖥️',
  Backend: '⚙️',
  Embedded: '🔌',
  Tools: '🛠️'
};

function SkillBadge({ skill }) {
  const dotColor = levelColors[skill.level] || 'bg-gray-500';

  return (
    <div className="flex items-center gap-2 bg-dark-card border border-dark-border/50 hover:border-blue/50 rounded-lg px-4 py-2.5 transition-all duration-200 hover:scale-105 cursor-default">
      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dotColor}`} title={skill.level} />
      <span className="text-gray-200 text-sm font-medium">{skill.name}</span>
    </div>
  );
}

export default function Skills({ skills }) {
  if (!skills || skills.length === 0) return null;

  // Group by category
  const grouped = skills.reduce((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  const categoryOrder = ['Frontend', 'Backend', 'Embedded', 'Tools'];
  const sortedCategories = [
    ...categoryOrder.filter((c) => grouped[c]),
    ...Object.keys(grouped).filter((c) => !categoryOrder.includes(c))
  ];

  return (
    <section id="skills" className="py-24 bg-dark-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            My{' '}
            <span className="text-blue border-b-2 border-blue pb-1">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg">Technologies I work with</p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 justify-center mb-10">
          {Object.entries(levelColors).map(([level, color]) => (
            <div key={level} className="flex items-center gap-2 text-sm text-gray-400">
              <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
              {level}
            </div>
          ))}
        </div>

        {/* Categories */}
        <div className="space-y-10">
          {sortedCategories.map((category) => (
            <div key={category}>
              <h3 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">
                <span>{categoryIcons[category] || '📦'}</span>
                <span>{category}</span>
                <span className="text-xs text-gray-500 font-normal">
                  ({grouped[category].length})
                </span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {grouped[category].map((skill, i) => (
                  <SkillBadge key={i} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
