const experiences = [
  {
    role: "React Native Developer",
    company: "Twinleaves E-Commerce Pvt. Ltd.",
    duration: "Apr 2025 – Present",
    points: [
      "Developed and optimized mobile apps for mPOS, restaurant POS, QSR, dine-in, and e-commerce platforms",
      "Built reusable components using React Native & Redux Toolkit, reducing code duplication by 40%",
      "Improved app performance by 30% and reduced crash rates by 45% through debugging and optimization",
      "Implemented restaurant workflows including table management, captain ordering, and order fulfillment",
      "Integrated ESC/POS thermal printing for billing systems",
      "Managed Play Store releases with stable production builds",
    ],
  },
  {
    role: "React Native Developer Intern",
    company: "IMG Global Infotech Pvt. Ltd.",
    duration: "May 2024 – Jan 2025",
    points: [
      "Developed reusable cross-platform UI components using React Native",
      "Improved map performance by 40% using optimized rendering techniques",
      "Integrated Firebase Authentication, Firestore, and Analytics",
      "Worked on scalable architecture and modular code practices",
    ],
  },
];

const Experience = () => {
  return (
    <div id="experience" className="py-20 px-6 bg-black text-white">
      
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center mb-4">
        Experience
      </h2>

      <p className="text-gray-500 text-center mb-12">
        My professional journey and work experience
      </p>

      {/* Timeline Container */}
      <div className="max-w-3xl mx-auto space-y-10">
        {experiences.map((exp, index) => (
          <div key={index} className="relative pl-8">
            
            {/* Vertical Line */}
            <div className="absolute left-0 top-3 bottom-0 w-[1px] bg-gray-800"></div>

            {/* Dot */}
            <div className="absolute left-[-6px] top-3 w-3 h-3 bg-purple-500 rounded-full"></div>

            {/* Content */}
            <h3 className="text-xl font-semibold">
              {exp.role}
            </h3>

            <p className="text-gray-300 text-sm font-medium">
              {exp.company}
            </p>

            <p className="text-gray-500 text-xs mb-4">
              {exp.duration}
            </p>

            {/* Points */}
            <div className="space-y-2">
              {exp.points.map((point, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-gray-300">
                  <span className="w-2 h-2 bg-purple-500 rounded-full mt-2"></span>
                  <span>{point}</span>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Experience;
