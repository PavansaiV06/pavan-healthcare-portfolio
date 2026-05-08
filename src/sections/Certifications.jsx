import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, BadgeCheck, BrainCircuit, CalendarDays, Database, ExternalLink, IdCard, ShieldCheck, Sparkles } from 'lucide-react'
import SectionHeader from '../components/SectionHeader.jsx'
import TiltCard from '../components/TiltCard.jsx'
import certificationsData from '../data/certifications.json'

const categoryIcons = {
  'clinical-compliance-research': ShieldCheck,
  'ai-cloud-healthcare-technology': BrainCircuit,
  'analytics-sql-sas-business': Database,
}

const getAllCertifications = () =>
  certificationsData.categories.flatMap((category) =>
    category.certifications.map((certification) => ({
      ...certification,
      category: category.title,
    })),
  )

const CertificationCard = ({ certification, index, compact = false, featured = false }) => (
  <TiltCard
    as={motion.article}
    intensity={compact ? 4 : 5}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.45, delay: index * 0.04 }}
    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-5 shadow-glass backdrop-blur-xl transition hover:border-cyan-300/35"
  >
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(34,211,238,0.15),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.07),transparent_45%)] opacity-60 transition group-hover:opacity-100" />
    <div className="relative z-10">
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.14)]">
          <BadgeCheck className="h-5 w-5" />
        </span>
        {featured ? (
          <span className="rounded-full border border-beige/20 bg-beige/10 px-3 py-1 font-mono text-[0.63rem] uppercase tracking-[0.16em] text-beige">
            Featured
          </span>
        ) : null}
      </div>

      <h3 className="mt-4 font-heading text-lg font-semibold leading-snug text-white sm:text-xl">{certification.name}</h3>
      <p className="mt-2 text-sm font-medium text-cyan-100">{certification.issuer}</p>

      <div className="mt-4 grid gap-2 text-xs text-slate-300">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/55 px-3 py-2">
          <CalendarDays className="h-4 w-4 text-cyan-200/80" />
          <span>Issued: {certification.issuedDate || 'Not listed'}</span>
        </div>
        {certification.expiry ? (
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/55 px-3 py-2">
            <CalendarDays className="h-4 w-4 text-beige" />
            <span>Expires: {certification.expiry}</span>
          </div>
        ) : null}
        {certification.credentialId ? (
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/55 px-3 py-2">
            <IdCard className="h-4 w-4 text-cyan-200/80" />
            <span>ID: {certification.credentialId}</span>
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {certification.skills.map((skill) => (
          <span key={skill} className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100">
            {skill}
          </span>
        ))}
      </div>
    </div>
  </TiltCard>
)

const FeaturedAiCertificate = ({ certificate, index }) => (
  <TiltCard
    as={motion.article}
    intensity={5}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.55, delay: index * 0.08 }}
    className="group relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-950/70 p-4 shadow-[0_24px_80px_rgba(8,145,178,0.18)] backdrop-blur-2xl transition hover:border-cyan-200/45 sm:p-5"
  >
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(34,211,238,0.18),transparent_34%),radial-gradient(circle_at_82%_0%,rgba(59,130,246,0.16),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_46%)] opacity-80 transition group-hover:opacity-100" />
    <div className="relative z-10 grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
      <div className="relative min-h-52 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <img
          src={certificate.certificateImage}
          alt={`${certificate.name} certificate preview`}
          className="h-full min-h-52 w-full object-cover opacity-95 transition duration-500 group-hover:scale-[1.04]"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-between bg-[linear-gradient(135deg,rgba(15,23,42,0.38),rgba(8,47,73,0.24),rgba(2,6,23,0.72))] p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cyan-100">
              Certificate preview
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.9)]" />
          </div>
          <div>
            <p className="font-heading text-2xl font-semibold text-white">{certificate.issuer}</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">{certificate.name}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-100 shadow-[0_0_26px_rgba(34,211,238,0.16)]">
              <Sparkles className="h-4 w-4" />
              Verified credential
            </span>
          </div>
          <h3 className="mt-5 font-heading text-2xl font-semibold leading-tight text-white">{certificate.name}</h3>
          <p className="mt-2 text-sm font-medium text-beige">Issuer: {certificate.issuer}</p>
          <p className="mt-1 text-sm text-slate-300">Certificate Holder: {certificate.certificateHolder}</p>

          <div className="mt-5 grid gap-2 text-xs text-slate-300">
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.045] px-3 py-2">
              <IdCard className="h-4 w-4 text-cyan-200/85" />
              <span className="break-all">Credential ID: {certificate.credentialId}</span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.045] px-3 py-2">
              <CalendarDays className="h-4 w-4 text-cyan-200/85" />
              <span>Issued: {certificate.issuedDate || 'Verified by GrowthSchool link'}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {certificate.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <a
          href={certificate.verificationUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-50 shadow-[0_0_28px_rgba(34,211,238,0.13)] transition hover:-translate-y-1 hover:border-cyan-200 hover:bg-cyan-300 hover:text-slate-950"
        >
          View Certificate <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  </TiltCard>
)

const Certifications = () => {
  const [activeCategoryId, setActiveCategoryId] = useState(certificationsData.categories[0].id)
  const allCertifications = useMemo(() => getAllCertifications(), [])
  const featuredCertifications = certificationsData.featured
    .map((name) => allCertifications.find((certification) => certification.name === name))
    .filter(Boolean)
  const activeCategory = certificationsData.categories.find((category) => category.id === activeCategoryId)

  return (
    <section id="certifications" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeader
          eyebrow="Certifications"
          title="Credential signals for healthcare operations, AI workflow integration, and analytics roles."
          description="A structured certification view built from JSON data, with featured credentials up front and tabbed categories for faster recruiter scanning."
        />

        <div className="mb-8 rounded-[2rem] border border-cyan-300/15 bg-slate-950/55 p-4 shadow-glass backdrop-blur-2xl sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-100">
                <BrainCircuit className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300/80">Featured AI Certifications</p>
                <p className="text-sm text-slate-300">Verified GrowthSchool AI credentials with recruiter-friendly certificate access</p>
              </div>
            </div>
            <span className="w-fit rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-100">
              Verification links included
            </span>
          </div>
          <div className="mt-6 grid gap-5 xl:grid-cols-2">
            {certificationsData.featuredAi.map((certificate, index) => (
              <FeaturedAiCertificate key={certificate.credentialId} certificate={certificate} index={index} />
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-cyan-300/15 bg-slate-950/55 p-4 shadow-glass backdrop-blur-2xl sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-100">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300/80">Featured credentials</p>
                <p className="text-sm text-slate-300">High-signal certifications for recruiter review</p>
              </div>
            </div>
            <span className="w-fit rounded-full border border-beige/20 bg-beige/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-beige">
              {featuredCertifications.length} featured
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featuredCertifications.map((certification, index) => (
              <CertificationCard key={certification.name} certification={certification} index={index} compact featured />
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 rounded-3xl border border-white/10 bg-white/[0.035] p-2 backdrop-blur-xl">
          {certificationsData.categories.map((category) => {
            const Icon = categoryIcons[category.id] || BadgeCheck
            const isActive = activeCategoryId === category.id

            return (
              <button
                type="button"
                key={category.id}
                onClick={() => setActiveCategoryId(category.id)}
                className={`flex min-h-12 flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition sm:min-w-[220px] ${
                  isActive
                    ? 'border border-cyan-300/35 bg-cyan-300/15 text-cyan-50 shadow-[0_0_26px_rgba(34,211,238,0.14)]'
                    : 'border border-transparent text-slate-300 hover:border-white/10 hover:bg-white/[0.055] hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{category.title}</span>
              </button>
            )
          })}
        </div>

        <motion.div
          key={activeCategory.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-6"
        >
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-300/75">Certification category</p>
              <h3 className="mt-2 font-heading text-2xl font-semibold text-white">{activeCategory.title}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">{activeCategory.summary}</p>
            </div>
            <span className="w-fit rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-sm font-semibold text-cyan-100">
              {activeCategory.certifications.length} credentials
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {activeCategory.certifications.map((certification, index) => (
              <CertificationCard key={certification.name} certification={certification} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications
