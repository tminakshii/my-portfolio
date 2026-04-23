const skills = [
  {
    category: "Mobile Development",
    items: ["React Native", "Redux", "Redux Toolkit", "React Navigation", "Custom Hooks"],
  },
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "HTML", "CSS"],
  },
  {
    category: "Backend & APIs",
    items: ["REST APIs", "Firebase", "Google Analytics"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "GitHub", "GitLab", "Android Studio", "Xcode", "VS Code"],
  },
];


const Skills = () => {
  return (
    <div id="skills" className="py-20 px-6 bg-black text-white">
      
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center mb-4">
        Skills
      </h2>

      <p className="text-gray-500 text-center mb-12">
        Technologies and tools I work with
      </p>

      {/* Grid */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-900 p-6 rounded-2xl border border-gray-800 hover:border-purple-500 transition"
          >
            <h3 className="text-lg font-semibold mb-4">
              {skill.category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {skill.items.map((item, i) => (
                <span
                  key={i}
                  className="text-sm bg-gray-800 px-3 py-1 rounded-full border border-gray-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Skills;