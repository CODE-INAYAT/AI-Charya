import { AnimatePresence, motion } from "framer-motion";

type Theme = "light" | "dark";

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
  compact?: boolean;
};

export default function ThemeToggle({ theme, onToggle, compact = false }: ThemeToggleProps) {
  const isDark = theme === "dark";
  const toggleWidth = compact ? 64 : 80;
  const knobSizeClass = compact ? "h-7 w-7" : "h-9 w-9";
  const containerClass = compact ? "h-9 w-16" : "h-11 w-20";
  const iconWrapClass = compact ? "h-7 w-7" : "h-9 w-9";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`relative flex ${containerClass} items-center rounded-full border border-[color:var(--border)] bg-[color:var(--card)] px-1 shadow-[0_8px_30px_-16px_rgba(8,19,45,0.45)] transition-all duration-300 hover:shadow-[0_12px_36px_-14px_rgba(8,19,45,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--bg)]`}
    >
      <motion.span
        className={`absolute left-1 top-1 ${knobSizeClass} rounded-full bg-gradient-to-br from-[#3b82f6] to-[#06b6d4]`}
        animate={{ x: isDark ? toggleWidth - (compact ? 36 : 44) : 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
      />
      <div className="relative z-10 flex w-full justify-between px-[2px] text-xs font-semibold">
        <span className={`grid ${iconWrapClass} place-items-center transition-colors ${isDark ? "text-[color:var(--muted)]" : "text-white"}`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
        </span>
        <span className={`grid ${iconWrapClass} place-items-center transition-colors ${isDark ? "text-white" : "text-[color:var(--muted)]"}`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3c0 0 0 0 0 0A7 7 0 0 0 21 12.79z" />
          </svg>
        </span>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          className="sr-only"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {theme} mode active
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
