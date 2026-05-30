import { Section } from "../ui/Section"
import { portfolioData } from "../../data/portfolio"
import { GlassCard } from "../ui/GlassCard"

export function Skills() {
  const categories = [
    { title: "Languages", items: portfolioData.skills.languages },
    { title: "Frameworks", items: portfolioData.skills.frameworks },
    { title: "Infrastructure", items: portfolioData.skills.infrastructure },
    { title: "Observability", items: portfolioData.skills.observability },
  ]

  return (
    <Section id="skills" className="bg-surface/20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
          Technical <span className="text-gray-500">Arsenal.</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, index) => (
            <GlassCard key={category.title} className="p-8">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-brand-500 font-mono text-sm opacity-50">0{index + 1}</span>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.items.map(skill => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-surface border border-surfaceBorder rounded-lg text-gray-300 font-medium hover:border-brand-500/50 hover:text-brand-300 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </Section>
  )
}
