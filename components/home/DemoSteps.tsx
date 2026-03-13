import { motion } from "framer-motion";
import Reveal from "./Reveal";

const steps = [
  {
    title: "Scan Learner Signals",
    text: "AI-Charya captures pace, confidence, and concept depth from every micro interaction.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 4h6M4 4v6M20 4h-6M20 4v6M4 20h6M4 20v-6M20 20h-6M20 20v-6" />
      </svg>
    ),
  },
  {
    title: "Adapt In Real Time",
    text: "Difficulty, activity type, and hints shift automatically to match each student state.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="8" />
      </svg>
    ),
  },
  {
    title: "Act With Confidence",
    text: "Teachers receive clear interventions, progress summaries, and next-best actions.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 12l5 5 11-11" />
      </svg>
    ),
  },
];

export default function DemoSteps() {
  return (
    <div className="relative mt-16">
      <div className="pointer-events-none absolute left-0 right-0 top-[3.15rem] hidden h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent md:block shadow-[0_0_10px_rgba(6,182,212,0.6)]" />
      <div className="grid gap-8 md:grid-cols-3 md:gap-10">
        {steps.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.1}>
            <motion.article
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group relative h-full rounded-[2rem] border border-[color:var(--border)] bg-gradient-to-b from-[color:var(--surface)] to-[color:var(--card)] p-8 shadow-sm hover:shadow-2xl hover:border-cyan-500/40"
            >
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/10 via-transparent to-blue-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative z-10">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/40 group-hover:rotate-6 transition-transform duration-300">
                  {step.icon}
                </div>
                <div className="mt-8 flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-600 dark:text-cyan-400">
                    {index + 1}
                  </span>
                  <p className="text-xs font-bold uppercase tracking-widest text-[color:var(--muted)] group-hover:text-cyan-500 transition-colors">Phase 0{index + 1}</p>
                </div>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-[color:var(--text)]">{step.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[color:var(--muted)]">{step.text}</p>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
