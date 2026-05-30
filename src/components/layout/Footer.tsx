import { portfolioData } from "../../data/portfolio"

export function Footer() {
  return (
    <footer className="border-t border-surfaceBorder py-12 mt-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-900/5 -z-10" />
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="text-xl font-display font-bold text-white">Shreya</span>
          <span className="text-brand-500">© {new Date().getFullYear()}</span>
        </div>
        
        <div className="flex gap-6 text-sm text-gray-400">
          <a href={portfolioData.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <a href={portfolioData.social.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href={portfolioData.social.email} className="hover:text-white transition-colors">Email</a>
        </div>
      </div>
    </footer>
  )
}
