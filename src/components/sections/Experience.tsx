import { Section } from "../ui/Section"
import { GlassCard } from "../ui/GlassCard"
import { portfolioData } from "../../data/portfolio"

export function Experience() {
  return (
    <Section id="experience" className="bg-surface/20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-16">
          Where I've <span className="text-gray-500">worked.</span>
        </h2>
        
        <div className="space-y-6">
          {portfolioData.experience.map((exp, index) => (
            <GlassCard key={exp.id} glowColor={index === 0 ? '#8a4dff' : undefined} className="p-8 md:p-10">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{exp.role}</h3>
                  <div className="text-xl text-brand-400 font-medium">{exp.company}</div>
                </div>
                <div className="text-gray-500 font-medium whitespace-nowrap bg-surface px-4 py-2 rounded-full border border-surfaceBorder text-sm">
                  {exp.period}
                </div>
              </div>
              
              <p className="text-gray-400 text-lg mb-6 max-w-3xl">
                {exp.description}
              </p>
              
              <ul className="space-y-3 mb-8">
                {exp.achievements.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <span className="text-brand-500 mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="flex flex-wrap gap-2">
                {exp.skills.map(skill => (
                  <span 
                    key={skill} 
                    className="text-sm px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300"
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
