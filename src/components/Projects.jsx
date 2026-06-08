const projects = [
  {
    title: "E-Commerce Platform",
    desc: "A full-stack e-commerce platform with payment processing, user auth, and admin dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Task Manager",
    desc: "A collaborative task management app with real-time updates and drag-and-drop.",
    tech: ["Next.js", "Socket.io", "PostgreSQL", "Tailwind"],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Weather Dashboard",
    desc: "Real-time weather dashboard with interactive maps and 7-day forecasts.",
    tech: ["React", "TypeScript", "Chart.js", "OpenWeather API"],
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Social Media App",
    desc: "A feature-rich social platform with posts, comments, likes, and real-time chat.",
    tech: ["React Native", "Firebase", "GraphQL", "Redis"],
    color: "from-orange-500 to-red-500",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
          Featured Projects
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto mb-12 rounded" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div
                className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}
              >
                <span className="text-white text-5xl font-bold opacity-30">{project.title[0]}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
