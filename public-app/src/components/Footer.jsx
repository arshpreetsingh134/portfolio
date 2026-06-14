export default function Footer() {
  return (
    <footer className="border-t border-[#21262d] py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600 font-mono">
          arshpreet<span className="text-blue-400">.</span>dev
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://linkedin.com/in/arshpreetsingh134"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/arshpreetsingh134"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
          >
            GitHub
          </a>
          <a
            href="mailto:arshpreetsingh134@gmail.com"
            className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
          >
            arshpreetsingh134@gmail.com
          </a>
        </div>
        <div className="text-xs text-slate-700">
          © {new Date().getFullYear()} Arshpreet Singh Bhatia
        </div>
      </div>
    </footer>
  )
}
