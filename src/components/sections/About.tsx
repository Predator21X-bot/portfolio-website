import { Section } from "../ui/Section"
import { portfolioData } from "../../data/portfolio"
import { CheckCircle2 } from "lucide-react"

export function About() {
  return (
    <Section id="about" className="overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              {portfolioData.about.title}
            </h2>
            <div className="prose prose-invert prose-lg text-gray-400">
              <p className="mb-6 leading-relaxed">
                {portfolioData.about.description}
              </p>
            </div>
          </div>
          
          <div className="bg-surface/30 border border-surfaceBorder rounded-3xl p-8 md:p-10 backdrop-blur-sm relative">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl pointer-events-none" />
            <h3 className="text-2xl font-bold text-white mb-6">Key Highlights</h3>
            <ul className="space-y-6 relative z-10">
              {portfolioData.about.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="mt-1 bg-brand-500/20 p-1 rounded-full text-brand-400 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="text-gray-300 text-lg">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
