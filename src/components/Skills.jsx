function Skills() {
  return (
    <section className="px-6 py-24 max-w-5xl mx-auto">
      
      <h2 className="text-3xl md:text-4xl font-bold mb-10">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

        {/* Skill Card */}
        {[
          "HTML",
          "CSS",
          "JavaScript",
          "React",
          "Tailwind CSS",
          "Git & GitHub",
          "Python",
          "SQL",
          "Problem Solving",
        ].map((skill) => (
          <div
            key={skill}
            className="border border-white/10 rounded-lg p-4 text-center text-gray-300 hover:border-indigo-500 transition"
          >
            {skill}
          </div>
        ))}

      </div>

    </section>
  )
}

export default Skills
