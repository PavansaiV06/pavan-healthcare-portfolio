import { Route, Routes } from 'react-router-dom'
import Navbar from './layouts/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import ImpactMetrics from './sections/ImpactMetrics.jsx'
import HealthcareExpertise from './sections/HealthcareExpertise.jsx'
import LeadershipPrinciples from './sections/LeadershipPrinciples.jsx'
import Skills from './sections/Skills.jsx'
import ExperienceTimeline from './sections/ExperienceTimeline.jsx'
import STARCaseStudies from './sections/STARCaseStudies.jsx'
import FeaturedProjects from './sections/FeaturedProjects.jsx'
import CareFlowShowcase from './sections/CareFlowShowcase.jsx'
import HealthcareAIThoughts from './sections/HealthcareAIThoughts.jsx'
import ResearchPublications from './sections/ResearchPublications.jsx'
import GraduateProjects from './sections/GraduateProjects.jsx'
import ResearchPresentations from './sections/ResearchPresentations.jsx'
import AcademicConferencesTraining from './sections/AcademicConferencesTraining.jsx'
import AwardsRecognition from './sections/AwardsRecognition.jsx'
import Certifications from './sections/Certifications.jsx'
import Recommendations from './sections/Recommendations.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'
import ExperienceImpactPage from './pages/ExperienceImpactPage.jsx'

const HomePage = () => (
  <main className="relative mx-auto max-w-7xl px-6 pb-24 pt-6 sm:px-8">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.16),_transparent_34%)]" />
    <Hero />
    <ImpactMetrics />
    <HealthcareExpertise />
    <LeadershipPrinciples />
    <Skills />
    <ExperienceTimeline />
    <STARCaseStudies />
    <FeaturedProjects />
    <CareFlowShowcase />
    <HealthcareAIThoughts />
    <ResearchPublications />
    <GraduateProjects />
    <ResearchPresentations />
    <AcademicConferencesTraining />
    <AwardsRecognition />
    <Certifications />
    <Recommendations />
    <Contact />
  </main>
)

function App() {
  return (
    <div className="min-h-screen bg-[#061021] text-slate-100 overflow-hidden">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/experience/:slug" element={<ExperienceImpactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
