function Contact() {
  return (
    <section
      id="contact"
      className="px-6 py-24 max-w-5xl mx-auto"
    >
      <h2 className="text-3xl md:text-4xl font-bold mb-6">
        Get In Touch
      </h2>

      <p className="text-gray-400 max-w-xl mb-12">
        I’m currently open to internship and placement opportunities.
        If you have a question or just want to say hi, my inbox is always open.
      </p>

      <div className="grid md:grid-cols-2 gap-10">

        {/* Contact Info */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-1">Email</h3>
            <p className="text-gray-400">yourname@email.com</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-1">Location</h3>
            <p className="text-gray-400">India</p>
          </div>

          <div className="flex gap-4 pt-4">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition"
            >
              GitHub
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition"
            >
              LeetCode
            </a>
          </div>
        </div>

        {/* Contact Form (UI only) */}
        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-black border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-indigo-500"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-black border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-indigo-500"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full bg-black border border-white/10 rounded-md px-4 py-3 focus:outline-none focus:border-indigo-500"
          ></textarea>

          <button
            type="submit"
            className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-md transition"
          >
            Send Message
          </button>
        </form>

      </div>
    </section>
  )
}

export default Contact
