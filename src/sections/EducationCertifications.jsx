import AnimatedContainer from '../layouts/AnimatedContainer.jsx'
import certifications from '../data/certifications.json'
import education from '../data/education.json'

const EducationCertifications = () => {
  return (
    <section id="education" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:px-8 lg:grid-cols-[0.95fr_0.85fr]">
        <div>
          <div className="mb-8 space-y-3">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Knowledge foundation</p>
            <h2 className="text-3xl font-semibold text-slate-100 sm:text-4xl">Healthcare analytics and operations learning areas.</h2>
          </div>
          <div className="space-y-4">
            {education.map((item, index) => (
              <AnimatedContainer key={item.degree} delay={0.04 * index}>
                <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
                  <h3 className="text-xl font-semibold text-slate-100">{item.degree}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.institution} | {item.period}</p>
                  <p className="mt-4 text-slate-300">{item.summary}</p>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-8 space-y-3">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Professional knowledge</p>
            <h2 className="text-3xl font-semibold text-slate-100 sm:text-4xl">Healthcare standards and governance areas.</h2>
          </div>
          <div className="space-y-4">
            {certifications.map((item, index) => (
              <AnimatedContainer key={item.name} delay={0.04 * index}>
                <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl">
                  <h3 className="text-xl font-semibold text-slate-100">{item.name}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.issuer} | {item.year}</p>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default EducationCertifications
