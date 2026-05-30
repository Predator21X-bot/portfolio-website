import { Section } from "../ui/Section"
import { portfolioData } from "../../data/portfolio"
import { ArrowRight, Mail } from "lucide-react"

export function Contact() {
  return (
    <Section id="contact">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center justify-center p-4 bg-brand-500/10 rounded-full mb-8">
          <Mail className="w-8 h-8 text-brand-400" />
        </div>
        <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Let's build something <span className="text-gray-500">scalable.</span>
        </h2>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        
        <a 
          href={portfolioData.social.email}
          className="group inline-flex items-center gap-3 bg-white text-black px-8 py-5 rounded-full font-bold text-lg hover:bg-gray-100 transition-all hover:scale-105 active:scale-95"
        >
          Say Hello
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </Section>
  )
}
