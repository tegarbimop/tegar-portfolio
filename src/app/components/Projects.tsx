export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-black">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-white">
          Projects
        </h2>

        <div className="bg-zinc-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-semibold text-white">
            Sporton App
          </h3>

          <a
            href="https://sporton-fe-vercel-deploy-psi.vercel.app"
            className="text-blue-400 hover:text-blue-300 transition"
          >
            View Project →
          </a>
        </div>
      </div>
    </section>
  )
}