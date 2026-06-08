export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
          About Me
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto mb-12 rounded" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop"
              alt="Workspace"
              className="rounded-2xl shadow-lg w-full"
            />
          </div>
          <div>
            <p className="text-gray-600 leading-relaxed mb-4">
              I'm a full-stack developer with a keen eye for design and a passion for building
              seamless digital experiences. I specialize in React, Node.js, and modern JavaScript
              frameworks.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              With a strong foundation in both front-end and back-end development, I strive to
              create applications that are not only functional but also delightful to use.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-semibold text-gray-900">Name:</span>
                <span className="text-gray-600 ml-2">Pooja Saxena</span>
              </div>
              <div>
                <span className="font-semibold text-gray-900">Email:</span>
                <span className="text-gray-600 ml-2">pooja@example.com</span>
              </div>
              <div>
                <span className="font-semibold text-gray-900">Location:</span>
                <span className="text-gray-600 ml-2">New York, USA</span>
              </div>
              <div>
                <span className="font-semibold text-gray-900">Freelance:</span>
                <span className="text-gray-600 ml-2">Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
