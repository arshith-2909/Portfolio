function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex justify-between items-center border-b border-white/10">
      
      <h1 className="text-xl font-bold tracking-wide">
        Arshith<span className="text-indigo-500">.</span>
      </h1>

      <ul className="hidden md:flex gap-8 text-sm text-gray-300">
        <li className="hover:text-white cursor-pointer">Home</li>
        <li className="hover:text-white cursor-pointer">About</li>
        <li className="hover:text-white cursor-pointer">Projects</li>
        <li className="hover:text-white cursor-pointer">Contact</li>
      </ul>

      <a
        href="#"
        className="hidden md:block px-4 py-2 text-sm rounded-md bg-indigo-500 hover:bg-indigo-600 transition"
      >
        Resume
      </a>
    </nav>
  )
}

export default Navbar
