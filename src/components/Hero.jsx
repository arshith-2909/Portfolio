function Hero() {
  return (
    <section className="flex flex-col justify-center items-center text-center px-6 pt-32">
      
      <p className="text-gray-400 mb-4">
        Hi, my name is
      </p>

      <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
        Arshith CP
      </h1>

      <h2 className="text-3xl md:text-5xl font-bold text-gray-400 mb-6">
        Frontend Developer
      </h2>

      <p className="max-w-xl text-gray-500 mb-8">
        I build modern, responsive web applications using React and Tailwind CSS,
        focusing on clean UI and performance — actively seeking internships and placements.
      </p>

      <div className="flex gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-md transition"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 border border-gray-600 hover:border-white rounded-md transition"
        >
          Contact Me
        </a>
      </div>

    </section>
  )
}

export default Hero
