import { Section } from "../ui/Section"
import { GlassCard } from "../ui/GlassCard"
import { portfolioData } from "../../data/portfolio"
import { ArrowUpRight } from "lucide-react"

export function Projects() {
  return (
    <Section id="projects">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <h2 className="text-4xl md:text-5xl font-bold max-w-xl">
            Selected <span className="text-gray-500">works.</span>
          </h2>
          <p className="text-gray-400 max-w-md">
            A collection of projects showcasing my expertise in distributed systems, AI integration, and scalable architecture.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.projects.map((project, index) => (
            <GlassCard 
              key={project.id} 
              className={`flex flex-col h-full ${index === 0 ? 'md:col-span-2 lg:col-span-2 bg-gradient-to-br from-surface/80 to-brand-900/20' : ''}`}
            >
              <div className="flex justify-between items-start mb-12">
                <span className="text-xs font-semibold tracking-wider text-brand-400 uppercase bg-brand-500/10 px-3 py-1 rounded-full border border-brand-500/20">
                  {project.category}
                </span>
                <a href={project.link} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-white">
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
              
              <div className="mt-auto">
                <h3 className={`${index === 0 ? 'text-3xl md:text-4xl' : 'text-2xl'} font-bold text-white mb-4`}>
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-8 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-medium px-2 py-1 bg-surface border border-surfaceBorder rounded text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </Section>
  )
}
