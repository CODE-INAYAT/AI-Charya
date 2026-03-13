import Link from "next/link";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#demo" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

const companyLinks = [
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
  { label: "Login", href: "/login" },
  { label: "Sign Up", href: "/signup" },
];

const socialLinks = [
  { label: "X", href: "https://x.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
];

export default function HomeFooter() {
  return (
    <footer className="border-t border-[color:var(--border)] bg-[color:var(--footer-surface)] py-14 md:py-16">
      <div className="mx-auto grid w-[min(1180px,92%)] gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" legacyBehavior>
            <a className="group inline-flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#0ea5e9] via-[#14b8a6] to-[#22c55e] text-sm font-extrabold text-white">AC</span>
              <span>
                <span className="block font-heading text-lg font-bold text-[color:var(--text)]">AI-Charya</span>
                <span className="block text-xs text-[color:var(--muted)]">Adaptive Learning Platform</span>
              </span>
            </a>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[color:var(--muted)]">
            A modern AI learning system for schools that want measurable progress, better engagement, and smarter interventions.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[color:var(--text)]">Product</p>
          <ul className="mt-4 space-y-3 text-sm text-[color:var(--muted)]">
            {productLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors hover:text-[color:var(--text)]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[color:var(--text)]">Company</p>
          <ul className="mt-4 space-y-3 text-sm text-[color:var(--muted)]">
            {companyLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition-colors hover:text-[color:var(--text)]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[color:var(--text)]">Social</p>
          <ul className="mt-4 space-y-3 text-sm text-[color:var(--muted)]">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[color:var(--text)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex w-[min(1180px,92%)] flex-col gap-3 border-t border-[color:var(--border)] pt-6 text-sm text-[color:var(--muted)] md:flex-row md:items-center md:justify-between">
        <p>Copyright {new Date().getFullYear()} AI-Charya. All rights reserved.</p>
        <p>Built for modern, adaptive, student-first learning.</p>
      </div>
    </footer>
  );
}
