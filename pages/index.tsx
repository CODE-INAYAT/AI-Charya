import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import DemoSteps from "../components/home/DemoSteps";
import HomeFooter from "../components/home/HomeFooter";
import Reveal from "../components/home/Reveal";
import SectionHeader from "../components/home/SectionHeader";
import ThemeToggle from "../components/home/ThemeToggle";

type Theme = "light" | "dark";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#demo" },
  { label: "Benefits", href: "#benefits" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const featureCards = [
  {
    title: "Adaptive Learning Paths",
    text: "AI calibrates every lesson to each student with dynamic challenge levels and context-aware guidance.",
    stat: "39% faster mastery",
    icon: (
      <svg className="h-6 w-6 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: "from-cyan-500/20 to-blue-500/5",
  },
  {
    title: "Insightful Dashboard",
    text: "Live competency maps, intervention alerts, and progression heatmaps help educators act instantly.",
    stat: "11h saved weekly",
    icon: (
      <svg className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
      </svg>
    ),
    color: "from-indigo-500/20 to-purple-500/5",
  },
  {
    title: "Gamified Practice",
    text: "Micro-missions, streaks, and milestone rewards keep motivation highly focused without distracting.",
    stat: "2.4x completion",
    icon: (
      <svg className="h-6 w-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    color: "from-emerald-500/20 to-teal-500/5",
  },
];

const benefits = [
  {
    title: "Detect learning signals in real time",
    text: "Track confidence, speed, and concept retention while students work. AI-Charya continuously adapts activity format and complexity.",
  },
  {
    title: "Personalize every micro-session",
    text: "Turn a single curriculum into differentiated journeys, automatically generated for advanced learners and students who need reinforcement.",
  },
  {
    title: "Deliver measurable outcomes",
    text: "From day one, schools get clear impact metrics with actionable recommendations for teachers and academic leaders.",
  },
];

const testimonials = [
  {
    quote:
      "Student participation climbed within two weeks. The platform feels premium and practical at the same time.",
    name: "Aarav Mehta",
    role: "Academic Director, Northfield School",
  },
  {
    quote:
      "Our teachers stopped guessing where learners were stuck. AI-Charya gives us confidence and speed.",
    name: "Niharika Rao",
    role: "Principal, Greenline Public Academy",
  },
  {
    quote:
      "The micro-session design is exceptional. Kids stay focused and actually ask for more practice.",
    name: "Kabir Sethi",
    role: "Learning Coach, FutureMind Labs",
  },
];

const faqs = [
  {
    q: "Is AI-Charya suitable for different boards and curriculums?",
    a: "Yes. You can map outcomes to your current curriculum and deploy adaptive content without changing your core teaching flow.",
  },
  {
    q: "How long does implementation take for a school?",
    a: "Most teams onboard within one week, including teacher orientation, class setup, and baseline diagnostics.",
  },
  {
    q: "Can teachers intervene during adaptive sessions?",
    a: "Absolutely. Teachers can assign focus goals, override recommendations, and trigger targeted support activities in real time.",
  },
  {
    q: "Does AI-Charya support remote and hybrid learning?",
    a: "Yes. The experience is optimized for web and mobile so students can continue guided learning from school or home.",
  },
];

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const savedTheme = typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    const systemPrefersDark =
      typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme: Theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : systemPrefersDark ? "dark" : "light";

    setTheme(initialTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  return (
    <div className="homepage-root">
      <div className="ambient-layer" aria-hidden="true" />
      <header className="sticky top-0 z-50 border-b border-[color:var(--border)] bg-[color:var(--surface)]/90 backdrop-blur-xl transition-colors duration-500">
        <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between gap-2 px-3 sm:h-20 sm:px-4 lg:px-6">
          <Link href="/" legacyBehavior>
            <a className="group flex min-w-0 items-center gap-2 sm:gap-3">
              <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#0ea5e9] via-[#14b8a6] to-[#22c55e] text-sm font-extrabold text-white shadow-lg shadow-cyan-500/30 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                AC
              </div>
              <div className="min-w-0">
                <p className="font-heading max-w-[118px] truncate whitespace-nowrap text-base font-bold leading-none tracking-tight text-[color:var(--text)] sm:max-w-none sm:text-lg">
                  AI-Charya
                </p>
                <p className="mt-1 hidden whitespace-nowrap text-xs leading-none text-[color:var(--muted)] lg:block">
                  Adaptive Learning Platform
                </p>
              </div>
            </a>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[color:var(--muted)] transition-colors duration-200 hover:text-[color:var(--text)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
            <Link href="/signup" passHref legacyBehavior>
              <a className="group hidden md:inline-flex rounded-full bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(14,165,233,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_35px_-16px_rgba(14,165,233,0.95)]">
                <span className="inline-flex items-center gap-2">
                  Start Free
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m13 5 7 7-7 7" />
                  </svg>
                </span>
              </a>
            </Link>
            {mounted ? (
              <>
                <div className="sm:hidden">
                  <ThemeToggle
                    theme={theme}
                    onToggle={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
                    compact
                  />
                </div>
                <div className="hidden sm:block">
                  <ThemeToggle
                    theme={theme}
                    onToggle={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="h-9 w-16 animate-pulse rounded-full bg-[color:var(--card)] sm:hidden" />
                <div className="hidden h-11 w-20 animate-pulse rounded-full bg-[color:var(--card)] sm:block" />
              </>
            )}
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="grid h-10 w-10 place-items-center rounded-full border border-[color:var(--border)] text-[color:var(--text)] md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-[color:var(--border)] md:hidden"
            >
              <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-3 px-3 py-4 sm:px-4">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-transparent px-3 py-3 text-sm font-medium text-[color:var(--text)] hover:border-[color:var(--border)] hover:bg-[color:var(--card)]"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-2 pt-2 border-t border-[color:var(--border)]">
                  <Link href="/signup" passHref legacyBehavior>
                    <a
                      onClick={() => setMobileOpen(false)}
                      className="group flex w-full justify-center rounded-full bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(14,165,233,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_35px_-16px_rgba(14,165,233,0.95)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        Start Free
                        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14" />
                          <path d="m13 5 7 7-7 7" />
                        </svg>
                      </span>
                    </a>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="pt-2 sm:pt-3">
        <section className="section-shell relative overflow-hidden pb-20 pt-16 md:pb-28 md:pt-24">
          <div className="mx-auto grid w-[min(1180px,92%)] gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15 },
                },
              }}
            >
              <motion.h1 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                className="font-heading text-5xl font-extrabold leading-[1.05] tracking-tight text-[color:var(--text)] sm:text-6xl lg:text-[4.2rem]"
              >
                The AI classroom assistant that turns every lesson into <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent filter drop-shadow-sm">momentum.</span>
              </motion.h1>
              <motion.p 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                className="mt-6 max-w-xl text-lg leading-relaxed text-[color:var(--muted)] sm:text-xl"
              >
                AI-Charya adapts content in real time, helping students stay engaged while teachers get precise intervention signals and measurable outcomes.
              </motion.p>
              <motion.div 
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
              >
                <Link href="/signup" passHref legacyBehavior>
                  <a className="group relative inline-flex items-center justify-center overflow-hidden rounded-full p-[1px]">
                    <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-500 opacity-70 group-hover:opacity-100 transition-opacity duration-300 animate-spin-slow"></span>
                    <span className="relative inline-flex h-full w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 group-hover:bg-opacity-0">
                      Start Free Trial
                      <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 5 7 7-7 7" /></svg>
                    </span>
                  </a>
                </Link>
                <Link href="/dashboard" passHref legacyBehavior>
                  <a className="group inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--card)] px-8 py-3.5 text-sm font-semibold text-[color:var(--text)] transition-all duration-300 hover:border-cyan-500 hover:bg-cyan-500/5 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-cyan-500 transition-transform duration-300 group-hover:scale-110" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                    Watch Product Tour
                  </a>
                </Link>
              </motion.div>
              <motion.div 
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                className="mt-10 flex items-center gap-8 text-sm text-[color:var(--muted)] border-t border-[color:var(--border)] pt-6"
              >
                <div className="flex flex-col gap-1">
                  <p className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">1200+</p>
                  <p className="uppercase tracking-widest text-[10px] font-semibold text-[color:var(--muted)]">Active Classes</p>
                </div>
                <div className="h-10 w-px bg-[color:var(--border)]"></div>
                <div className="flex flex-col gap-1">
                  <p className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">95%</p>
                  <p className="uppercase tracking-widest text-[10px] font-semibold text-[color:var(--muted)]">Educator Math</p>
                </div>
              </motion.div>
            </motion.div>

            <Reveal delay={0.25}>
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -12, 0] }}
                transition={prefersReducedMotion ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="relative perspective-[1200px]"
              >
                <motion.div 
                  whileHover={{ rotateX: 5, rotateY: -5 }}
                  transition={{ duration: 0.4 }}
                  className="hero-panel relative z-10 rounded-[2.5rem] border border-[color:var(--border)] bg-gradient-to-b from-[color:var(--surface)] to-[color:var(--card)] p-2 backdrop-blur-2xl shadow-[0_40px_80px_-20px_rgba(2,20,32,0.6)] group"
                >
                  <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative rounded-[2rem] bg-[color:var(--card)] p-6 md:p-8">
                    <div className="mb-6 flex items-center justify-between border-b border-[color:var(--border)] pb-5">
                      <div className="flex items-center gap-3">
                        <div className="relative flex h-3 w-3">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500"></span>
                        </div>
                        <p className="font-semibold text-[color:var(--text)] tracking-tight">Live Learning Pulse</p>
                      </div>
                      <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-500 dark:text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">+18% this week</span>
                    </div>
                    <div className="space-y-5">
                      <div className="group/item relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 transition-all hover:bg-[color:var(--card)]">
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent transform -translate-x-full group-hover/item:translate-x-full transition-transform duration-1000" />
                        <div className="flex justify-between items-end mb-3">
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[color:var(--muted)]">Student focus score</p>
                          <span className="text-sm font-bold text-cyan-500">84%</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[color:var(--bg)] overflow-hidden shadow-inner">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-500 relative"
                            initial={{ width: 0 }}
                            whileInView={{ width: "84%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                          >
                            <div className="absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-r from-transparent to-white/30 animate-pulse" />
                          </motion.div>
                        </div>
                      </div>
                      <div className="group/item relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 transition-all hover:bg-[color:var(--card)]">
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent transform -translate-x-full group-hover/item:translate-x-full transition-transform duration-1000 delay-100" />
                        <div className="flex justify-between items-end mb-3">
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[color:var(--muted)]">Concept mastery</p>
                          <span className="text-sm font-bold text-blue-500">71%</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[color:var(--bg)] overflow-hidden shadow-inner">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 relative"
                            initial={{ width: 0 }}
                            whileInView={{ width: "71%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          >
                            <div className="absolute top-0 right-0 bottom-0 w-10 bg-gradient-to-r from-transparent to-white/30 animate-pulse" />
                          </motion.div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="group/card relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 transition-all hover:-translate-y-1 hover:shadow-lg hover:border-amber-500/30">
                          <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-amber-500/10 blur-xl transition-all group-hover/card:bg-amber-500/20" />
                          <p className="text-xs font-semibold text-[color:var(--muted)]">Intervention alerts</p>
                          <p className="mt-2 text-3xl font-extrabold text-[color:var(--text)]">06</p>
                        </div>
                        <div className="group/card relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 transition-all hover:-translate-y-1 hover:shadow-lg hover:border-cyan-500/30">
                          <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-cyan-500/10 blur-xl transition-all group-hover/card:bg-cyan-500/20" />
                          <p className="text-xs font-semibold text-[color:var(--muted)]">Micro sessions</p>
                          <p className="mt-2 text-3xl font-extrabold text-[color:var(--text)]">214</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
                {/* Decorative background glows */}
                <div className="pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-cyan-400/20 blur-[80px]" />
                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-500/20 blur-[80px]" />
                <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-full w-full rounded-full bg-indigo-500/10 blur-[100px]" />
              </motion.div>
            </Reveal>
          </div>
        </section>

        <section id="features" className="section-shell section-shell-alt scroll-mt-28 py-16 md:py-24">
          <div className="mx-auto w-[min(1180px,92%)]">
            <Reveal>
              <SectionHeader
                badge="Features"
                title="Built for schools that expect speed, clarity, and real progress."
                description="Every feature is designed to improve student engagement while giving teachers transparent, actionable insight."
              />
            </Reveal>
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {featureCards.map((card, index) => (
                <Reveal key={card.title} delay={0.08 * index}>
                  <article className="group relative h-full rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--card)] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_-20px_rgba(8,117,145,0.15)] overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 transition-opacity duration-500 group-hover:opacity-100 mix-blend-overlay`} />
                    <div className="relative z-10">
                      <div className="mb-6 flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--surface)] border border-[color:var(--border)] shadow-sm group-hover:scale-110 transition-transform duration-500">
                          {card.icon}
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[color:var(--muted)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
                          {card.stat}
                        </span>
                      </div>
                      <h3 className="mt-4 text-2xl font-bold tracking-tight text-[color:var(--text)] group-hover:text-cyan-500 transition-colors duration-300">{card.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--muted)]">{card.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="demo" className="section-shell scroll-mt-28 py-16 md:py-24">
          <div className="mx-auto w-[min(1180px,92%)]">
            <Reveal>
              <SectionHeader
                badge="How It Works"
                title="A simple, intelligent loop that personalizes every learning minute."
                description="From diagnostics to intervention, the platform continuously improves learning paths with minimal teacher overhead."
              />
            </Reveal>
            <DemoSteps />
          </div>
        </section>

        <section id="benefits" className="section-shell section-shell-alt scroll-mt-28 py-16 md:py-24">
          <div className="mx-auto grid w-[min(1180px,92%)] gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-start">
            <Reveal>
              <div className="sticky top-28 rounded-[2.5rem] border border-[color:var(--border)] bg-[color:var(--card)] p-10 shadow-xl overflow-hidden group">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-50" />
                <p className="section-kicker relative z-10">Value</p>
                <h2 className="mt-5 text-4xl font-bold leading-tight text-[color:var(--text)] relative z-10">Smarter workflows for teachers. Better outcomes for learners.</h2>
                <p className="mt-5 text-lg text-[color:var(--muted)] leading-relaxed relative z-10">Combine data-rich classroom insights with delightful student experiences in one elegant platform.</p>
              </div>
            </Reveal>

            <div className="space-y-6">
              {benefits.map((item, index) => (
                <Reveal key={item.title} delay={0.08 * index}>
                  <article className="group relative overflow-hidden rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--card)] p-8 transition-all hover:bg-[color:var(--surface)] hover:border-cyan-500/30 hover:shadow-2xl">
                    <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-cyan-400 to-blue-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative z-10 flex items-start gap-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-500/10 text-sm font-bold text-cyan-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-[color:var(--text)]">{item.title}</h3>
                        <p className="mt-3 text-[color:var(--muted)] leading-relaxed">{item.text}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="section-shell scroll-mt-28 py-16 md:py-24">
          <div className="mx-auto w-[min(1180px,92%)]">
            <Reveal>
              <SectionHeader
                badge="Social Proof"
                title="Loved by educators who care about measurable learning quality."
                description="Schools choose AI-Charya because it blends strong outcomes with a modern experience students and teachers enjoy daily."
              />
            </Reveal>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {testimonials.map((entry, index) => (
                <Reveal key={entry.name} delay={0.08 * index}>
                  <article className="group h-full rounded-[2rem] border border-[color:var(--border)] bg-[color:var(--card)] p-8 relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <svg className="absolute -right-4 -top-4 h-24 w-24 text-[color:var(--border)] opacity-30 group-hover:text-cyan-500/10 transition-colors duration-500" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true"><path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" /></svg>
                    <div className="relative z-10 flex flex-col h-full justify-between">
                      <p className="text-lg leading-relaxed text-[color:var(--text)] font-medium">
                        "{entry.quote}"
                      </p>
                      <div className="mt-8 flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-bold text-lg shadow-md shrink-0">
                          {entry.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-[color:var(--text)] tracking-tight">{entry.name}</p>
                          <p className="text-sm text-[color:var(--muted)]">{entry.role}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section-shell section-shell-alt scroll-mt-28 py-16 md:py-24">
          <div className="mx-auto w-[min(980px,92%)]">
            <Reveal>
              <SectionHeader
                badge="FAQ"
                title="Everything teams ask before launching AI-Charya."
                description="Quick answers for decision-makers, educators, and implementation teams evaluating adaptive learning platforms."
              />
            </Reveal>
            <div className="mt-12 space-y-4">
              {faqs.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <Reveal key={item.q} delay={0.05 * index}>
                    <article className={`overflow-hidden rounded-[1.5rem] border transition-all duration-300 ${isOpen ? 'border-cyan-500/50 bg-[color:var(--surface)] shadow-lg' : 'border-[color:var(--border)] bg-[color:var(--card)] hover:border-[color:var(--border)]/80 hover:bg-[color:var(--surface)]'}`}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-6 p-6 text-left"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      >
                        <span className={`text-[1.1rem] font-bold transition-colors ${isOpen ? 'text-cyan-600 dark:text-cyan-400' : 'text-[color:var(--text)]'}`}>{item.q}</span>
                        <div className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isOpen ? 'border-cyan-500 bg-cyan-500 text-white rotate-180' : 'border-[color:var(--border)] bg-transparent text-[color:var(--text)]'}`}>
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d={isOpen ? "M20 12H4" : "M12 4v16m8-8H4"} />
                          </svg>
                        </div>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                          >
                            <p className="px-6 pb-6 text-lg leading-relaxed text-[color:var(--muted)]">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-shell pb-20 pt-8 md:pb-28">
          <div className="mx-auto w-[min(1180px,92%)]">
            <Reveal>
              <div className="cta-panel relative overflow-hidden rounded-[3rem] border border-cyan-500/20 p-10 text-center shadow-2xl md:p-16 group">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay z-0"></div>
                
                <motion.div 
                  animate={prefersReducedMotion ? undefined : { x: [0, 50, 0], y: [0, 30, 0] }}
                  transition={prefersReducedMotion ? undefined : { duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute -right-20 -top-20 h-[600px] w-[600px] rounded-full bg-cyan-400/30 blur-[120px] pointer-events-none z-0"
                />
                <motion.div 
                  animate={prefersReducedMotion ? undefined : { x: [0, -50, 0], y: [0, -30, 0] }}
                  transition={prefersReducedMotion ? undefined : { duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-40 -left-20 h-[600px] w-[600px] rounded-full bg-blue-600/30 blur-[130px] pointer-events-none z-0"
                />
                <motion.div 
                  animate={prefersReducedMotion ? undefined : { scale: [1, 1.25, 1], opacity: [0.15, 0.35, 0.15] }}
                  transition={prefersReducedMotion ? undefined : { duration: 12, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full bg-teal-300/20 blur-[150px] pointer-events-none z-0"
                />
                
                <h2 className="mx-auto mt-2 max-w-4xl text-4xl font-extrabold leading-tight text-white md:text-6xl relative z-10">
                  Launch adaptive learning in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">days, not months.</span>
                </h2>
                <p className="mx-auto mt-6 max-w-2xl text-lg text-cyan-50/80 leading-relaxed relative z-10 font-medium">
                  Give your teaching team a modern AI command center and deliver strictly personalized learning at scale.
                </p>
                <div className="mt-10 flex flex-col justify-center gap-5 sm:flex-row relative z-10">
                  <Link href="/signup" passHref legacyBehavior>
                    <a className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-slate-900 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-cyan-50 group/btn">
                      Get Started Free
                      <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m13 5 7 7-7 7" /></svg>
                    </a>
                  </Link>
                  <Link href="/contact" passHref legacyBehavior>
                    <a className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cyan-200/20 bg-white/5 px-8 py-4 text-base font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-cyan-200/40 hover:scale-105">
                      Contact Sales
                    </a>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <HomeFooter />
    </div>
  );
}

