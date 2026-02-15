export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black/70 backdrop-blur-md p-4 flex justify-between z-50 border-b border-zinc-800">
      <h1 className="font-bold text-white">Tegar Bimo Prakoso Putra Ngabei (Bei)</h1>

      <div className="flex gap-6 text-gray-300">
        <a href="#about" className="hover:text-white transition">
          About
        </a>
        <a href="#projects" className="hover:text-white transition">
          Projects
        </a>
        <a href="#contact" className="hover:text-white transition">
          Contact
        </a>
      </div>
    </nav>
  )
}