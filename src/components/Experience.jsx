const experiences = [
  {
    role: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    period: "Jan 2023 - Present",
    desc: "Led the frontend team in building a SaaS platform serving 50K+ users. Improved performance by 40%.",
  },
  {
    role: "Full Stack Developer",
    company: "StartupXYZ",
    period: "Mar 2021 - Dec 2022",
    desc: "Developed and maintained multiple client-facing applications using React and Node.js.",
  },
  {
    role: "Junior Developer",
    company: "WebAgency Co.",
    period: "Jun 2019 - Feb 2021",
    desc: "Built responsive websites and web applications for various clients across industries.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
          Experience
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto mb-12 rounded" />

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 -translate-x-1/2" />

          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col md:flex-row gap-6 mb-10 ${
                idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div className="hidden md:block md:w-1/2" />
              <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white shadow -translate-x-1/2 mt-1.5 z-10" />
              <div className="md:w-1/2 ml-10 md:ml-0">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    {exp.period}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mt-3">{exp.role}</h3>
                  <p className="text-sm text-indigo-600 font-medium">{exp.company}</p>
                  <p className="text-gray-600 text-sm mt-2">{exp.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
