import { useState, useEffect, useRef } from 'react'
import {
  Shield,
  Pause,
  Zap,
  Calendar,
  ChevronDown,
  Check,
  Star,
  Lock,
  TrendingUp,
  BadgeCheck,
  Smartphone,
  ArrowRight,
  Menu,
  X,
  Instagram,
  Linkedin,
  Twitter,
} from 'lucide-react'

/* ─── Scroll-reveal wrapper ─── */
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* ─── FAQ Accordion ─── */
function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border-b border-sage-200/60 last:border-0">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-sage-600"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-charcoal md:text-lg">{question}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-sage-500 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100 pb-5' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-charcoal-muted leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  )
}

/* ─── Pricing constants ─── */
const TIERS = {
  basic: { label: 'Basic', rate: 1, accent: 'bg-sage-100 text-sage-700' },
  standard: { label: 'Standard', rate: 3, accent: 'bg-sage-500 text-white' },
  full: { label: 'Full', rate: 5, accent: 'bg-charcoal text-cream-50' },
}

const PLANS = [
  {
    name: 'Starter',
    price: '$1',
    period: '/day',
    coverage: '$50,000 personal accident cover',
    bestFor: 'occasional gig work',
    features: ['Personal accident up to $50K', 'Pause anytime', 'No lock-in'],
    highlighted: false,
  },
  {
    name: 'Standard',
    price: '$3',
    period: '/day',
    coverage: '$50,000 personal accident + $50/day hospitalisation cash',
    bestFor: 'regular freelancers & drivers',
    features: [
      'Everything in Starter',
      '$50/day hospitalisation cash',
      'Weekly billing option',
    ],
    highlighted: true,
  },
  {
    name: 'Full Portfolio',
    price: 'Custom',
    period: '',
    coverage: 'Life + critical illness as your income grows',
    bestFor: 'growing your protection over time',
    features: [
      'Everything in Standard',
      'Life & critical illness add-ons',
      'Dedicated advisor support',
    ],
    highlighted: false,
  },
]

const STEPS = [
  {
    icon: Zap,
    title: 'Sign up in 60 seconds',
    desc: 'No medical checks, no long forms — just your NRIC and a phone number.',
  },
  {
    icon: Calendar,
    title: 'Try free for 30 days',
    desc: 'Full personal accident + hospitalisation cash coverage, on us.',
  },
  {
    icon: Shield,
    title: 'Pay only what you use',
    desc: 'From $1/day, billed daily or weekly — only on days you choose.',
  },
  {
    icon: Pause,
    title: 'Pause or cancel anytime',
    desc: 'One tap in the app. No penalties, no questions asked.',
  },
]

const BENEFITS = [
  { icon: Lock, title: 'No lock-in contracts', desc: 'Stay because it works for you, not because you signed a contract.' },
  { icon: Pause, title: 'Pause during slow months', desc: 'Income dip? Tap pause. Your coverage stops, your wallet breathes.' },
  { icon: TrendingUp, title: 'Upgrade anytime as you grow', desc: 'Add hospitalisation cash or life cover when you\'re ready.' },
  { icon: BadgeCheck, title: 'Licensed & MAS-regulated', desc: 'Fully licensed under MAS\'s insurtech regulatory sandbox.' },
]

const TESTIMONIALS = [
  {
    quote: 'I drive Grab part-time. Slow week? I pause. Busy week? I\'m covered. It just makes sense.',
    name: 'Marcus T.',
    role: 'Grab driver, Tampines',
  },
  {
    quote: 'As a freelance designer, my income swings every month. Flexi is the first insurance that gets that.',
    name: 'Priya S.',
    role: 'UX designer, remote',
  },
  {
    quote: 'Signed up during my lunch break. Literally 60 seconds. That\'s how insurance should work.',
    name: 'Daniel L.',
    role: 'Food delivery rider, Jurong',
  },
]

const FAQS = [
  {
    q: 'What happens if I pause my plan?',
    a: 'Your coverage stops immediately — no charges on paused days. When you\'re ready, tap resume and you\'re covered again from the next day. There\'s no re-application or waiting period.',
  },
  {
    q: 'Is there a penalty for cancelling?',
    a: 'None at all. Cancel anytime with one tap. No exit fees, no clawbacks on your free trial, and no awkward phone calls.',
  },
  {
    q: 'Can I upgrade to a full insurance plan later?',
    a: 'Yes. As your income grows, you can add hospitalisation cash, life cover, or critical illness protection — all without starting over or re-doing medical checks.',
  },
  {
    q: 'Is my 30-day trial really free?',
    a: 'Completely free. Full Standard-tier coverage for 30 days, no credit card required to start. You\'ll only be billed if you choose to continue after the trial.',
  },
]

const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

function Logo({ className = '' }) {
  return (
    <a href="#" className={`flex items-center gap-2 ${className}`}>
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-500 shadow-soft">
        <Shield className="h-5 w-5 text-white" strokeWidth={2.5} />
      </div>
      <span className="text-xl font-bold tracking-tight text-charcoal">
        Flexi
      </span>
    </a>
  )
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xs">
      <div className="absolute -inset-4 rounded-[2.5rem] bg-sage-200/40 blur-2xl" />
      <div className="relative overflow-hidden rounded-[2rem] border border-sage-200/80 bg-white p-4 shadow-card">
        <div className="mb-4 flex items-center justify-between px-1">
          <Smartphone className="h-4 w-4 text-charcoal-muted" />
          <span className="text-xs font-medium text-charcoal-muted">My Plan</span>
          <div className="h-2 w-2 rounded-full bg-sage-400" />
        </div>
        <div className="rounded-2xl bg-cream-100 p-4">
          <div className="mb-1 text-xs font-medium uppercase tracking-wider text-sage-600">
            Standard Plan
          </div>
          <div className="mb-4 text-2xl font-bold text-charcoal">$3<span className="text-sm font-normal text-charcoal-muted">/day</span></div>
          <div className="space-y-2 text-sm text-charcoal-light">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-sage-500" />
              <span>$50K personal accident</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-sage-500" />
              <span>$50/day hospital cash</span>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-sage-200 bg-sage-50 px-4 py-3">
          <div>
            <div className="text-sm font-semibold text-charcoal">Coverage active</div>
            <div className="text-xs text-charcoal-muted">5 days this week</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-sage-600">Pause</span>
            <div className="relative h-7 w-12 rounded-full bg-sage-500 p-0.5">
              <div className="absolute right-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow-sm" />
            </div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {['Mon', 'Tue', 'Wed'].map((d) => (
            <div key={d} className="rounded-lg bg-sage-100 py-2 text-center text-xs font-medium text-sage-700">
              {d} ✓
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [daysPerWeek, setDaysPerWeek] = useState(5)
  const [tier, setTier] = useState('standard')
  const [openFAQ, setOpenFAQ] = useState(0)

  const rate = TIERS[tier].rate
  const dailyCost = rate
  const weeklyCost = daysPerWeek * rate
  const monthlyCost = Math.round(daysPerWeek * rate * 4.33 * 100) / 100

  const scrollTo = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-cream-50 font-sans text-charcoal antialiased">
      {/* ─── Sticky Nav ─── */}
      <header className="sticky top-0 z-50 border-b border-sage-200/50 bg-cream-50/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
          <Logo />

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-charcoal-light transition-colors hover:text-sage-600"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <button
              type="button"
              onClick={() => scrollTo('#pricing')}
              className="rounded-full bg-sage-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all hover:bg-sage-700 hover:shadow-card active:scale-[0.98]"
            >
              Get Covered
            </button>
          </div>

          <button
            type="button"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-sage-200/50 bg-cream-50 px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className="py-2 text-left text-sm font-medium text-charcoal-light"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollTo('#pricing')}
                className="mt-2 rounded-full bg-sage-600 px-5 py-3 text-sm font-semibold text-white"
              >
                Get Covered
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden px-5 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sage-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-sage-100/50 blur-3xl" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sage-200 bg-white px-4 py-1.5 text-sm font-medium text-sage-700 shadow-soft">
              <span className="h-2 w-2 rounded-full bg-sage-500" />
              Built for Singapore gig workers
            </div>
            <h1 className="mb-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-charcoal sm:text-5xl lg:text-[3.25rem]">
              Insurance that bends with your income.
            </h1>
            <p className="mb-8 max-w-lg text-lg leading-relaxed text-charcoal-muted sm:text-xl">
              Start from $1/day. Pause anytime. No penalties, no paperwork, no pressure.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sage-600 px-8 py-4 text-base font-semibold text-white shadow-card transition-all hover:bg-sage-700 hover:shadow-lg active:scale-[0.98]"
              >
                Start your free 30-day trial
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('#how-it-works')}
                className="inline-flex items-center justify-center gap-1 text-base font-medium text-sage-600 transition-colors hover:text-sage-700"
              >
                See how it works ↓
              </button>
            </div>
          </div>

          <Reveal delay={150}>
            <PhoneMockup />
          </Reveal>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section id="how-it-works" className="px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-14 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                How it works
              </h2>
              <p className="mx-auto max-w-xl text-charcoal-muted">
                Four simple steps from sign-up to covered — designed around the way you actually work.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 100}>
                <div className="group h-full rounded-2xl border border-sage-200/60 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-sage-300 hover:shadow-card">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 text-sage-600 transition-colors group-hover:bg-sage-500 group-hover:text-white">
                    <step.icon className="h-6 w-6" />
                  </div>
                  <div className="mb-1 text-xs font-bold uppercase tracking-wider text-sage-500">
                    Step {i + 1}
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-charcoal">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-charcoal-muted">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Premium Calculator ─── */}
      <section id="coverage" className="bg-white px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                Build your plan
              </h2>
              <p className="mx-auto max-w-xl text-charcoal-muted">
                Slide to match your schedule. See exactly what you&apos;ll pay — before you commit to anything.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="mx-auto max-w-2xl rounded-3xl border border-sage-200/60 bg-cream-50 p-8 shadow-card sm:p-10">
              {/* Days slider */}
              <div className="mb-10">
                <div className="mb-4 flex items-end justify-between">
                  <label htmlFor="days-slider" className="text-sm font-semibold text-charcoal">
                    How many days a week do you want coverage?
                  </label>
                  <span className="text-3xl font-bold text-sage-600">
                    {daysPerWeek}
                    <span className="text-base font-medium text-charcoal-muted"> days</span>
                  </span>
                </div>
                <input
                  id="days-slider"
                  type="range"
                  min={1}
                  max={7}
                  value={daysPerWeek}
                  onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-sage-200 accent-sage-600 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-sage-600 [&::-webkit-slider-thumb]:shadow-md"
                />
                <div className="mt-2 flex justify-between text-xs text-charcoal-muted">
                  <span>1 day</span>
                  <span>7 days</span>
                </div>
              </div>

              {/* Tier toggle */}
              <div className="mb-10">
                <p className="mb-4 text-sm font-semibold text-charcoal">Coverage tier</p>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {Object.entries(TIERS).map(([key, t]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTier(key)}
                      className={`rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 sm:px-4 sm:py-3.5 ${
                        tier === key
                          ? `${t.accent} shadow-soft ring-2 ring-sage-400/40`
                          : 'border border-sage-200 bg-white text-charcoal-light hover:border-sage-300'
                      }`}
                    >
                      {t.label}
                      <span className="mt-0.5 block text-xs font-normal opacity-80">
                        ${t.rate}/day
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live estimates */}
              <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  { label: 'Per day', value: `$${dailyCost.toFixed(2)}` },
                  { label: 'Per week', value: `$${weeklyCost.toFixed(2)}` },
                  { label: 'Per month', value: `$${monthlyCost.toFixed(2)}` },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-sage-200/60 bg-white px-3 py-4 text-center transition-transform duration-300 hover:scale-[1.02] sm:px-4"
                  >
                    <div className="text-xs font-medium text-charcoal-muted">{item.label}</div>
                    <div className="mt-1 text-xl font-bold text-charcoal sm:text-2xl">{item.value}</div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="w-full rounded-full bg-charcoal py-4 text-base font-semibold text-cream-50 shadow-card transition-all hover:bg-charcoal-light active:scale-[0.98]"
              >
                Lock in this plan
              </button>
              <p className="mt-4 text-center text-xs text-charcoal-muted">
                Estimates based on {daysPerWeek} active day{daysPerWeek !== 1 ? 's' : ''} per week at the{' '}
                {TIERS[tier].label} tier. First 30 days free.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── Pricing Cards ─── */}
      <section id="pricing" className="px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-14 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                Simple, honest pricing
              </h2>
              <p className="mx-auto max-w-xl text-charcoal-muted">
                Pick a plan that fits today. Upgrade when life — and income — changes.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 120}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card ${
                    plan.highlighted
                      ? 'border-sage-400 bg-white shadow-card ring-1 ring-sage-400/30'
                      : 'border-sage-200/60 bg-white shadow-soft'
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-sage-600 px-4 py-1 text-xs font-semibold text-white">
                      Most popular
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-charcoal">{plan.name}</h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-charcoal">{plan.price}</span>
                    {plan.period && (
                      <span className="text-charcoal-muted">{plan.period}</span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-light">{plan.coverage}</p>
                  <p className="mt-4 text-xs font-medium text-sage-600">
                    Best for: {plan.bestFor}
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-charcoal-light">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`mt-8 w-full rounded-full py-3.5 text-sm font-semibold transition-all active:scale-[0.98] ${
                      plan.highlighted
                        ? 'bg-sage-600 text-white hover:bg-sage-700'
                        : 'border border-sage-300 bg-cream-50 text-charcoal hover:bg-sage-50'
                    }`}
                  >
                    Choose Plan
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Trust / Why Switch ─── */}
      <section className="bg-white px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-14 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                Why people switch
              </h2>
              <p className="mx-auto max-w-xl text-charcoal-muted">
                Traditional insurance wasn&apos;t built for gig life. Flexi was.
              </p>
            </div>
          </Reveal>

          <div className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b, i) => (
              <Reveal key={b.title} delay={i * 80}>
                <div className="rounded-2xl border border-sage-200/60 bg-cream-50 p-6 transition-all duration-300 hover:border-sage-300 hover:shadow-soft">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-sage-600">
                    <b.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-bold text-charcoal">{b.title}</h3>
                  <p className="text-sm leading-relaxed text-charcoal-muted">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <blockquote className="flex h-full flex-col rounded-2xl border border-sage-200/60 bg-cream-50 p-6 transition-all duration-300 hover:shadow-soft">
                  <div className="mb-4 flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-sage-400 text-sage-400" />
                    ))}
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-charcoal-light">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-5 border-t border-sage-200/60 pt-4">
                    <div className="text-sm font-semibold text-charcoal">{t.name}</div>
                    <div className="text-xs text-charcoal-muted">{t.role}</div>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                Questions? We&apos;ve got you.
              </h2>
              <p className="text-charcoal-muted">
                Straight answers — no fine-print surprises.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-2xl border border-sage-200/60 bg-white px-6 shadow-soft sm:px-8">
              {FAQS.map((faq, i) => (
                <FAQItem
                  key={faq.q}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openFAQ === i}
                  onToggle={() => setOpenFAQ(openFAQ === i ? -1 : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="px-5 pb-20 lg:px-8 lg:pb-28">
        <Reveal>
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-sage-600 to-sage-700 px-8 py-16 text-center shadow-card sm:px-16 sm:py-20">
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Coverage that never feels like a commitment.
            </h2>
            <p className="mx-auto mb-8 max-w-lg text-sage-100">
              Join thousands of freelancers and gig workers across Singapore who protect their income on their own terms.
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-white px-10 py-4 text-base font-bold text-sage-700 shadow-lg transition-all hover:bg-cream-50 active:scale-[0.98]"
            >
              Start Free Trial
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-sage-200/60 bg-charcoal px-5 py-14 text-cream-200 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div>
              <Logo className="[&_span]:text-cream-50 [&_span_span]:text-sage-300" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-300/70">
                Flexible micro-insurance for Singapore&apos;s gig economy. Pause anytime, grow when you&apos;re ready.
              </p>
            </div>

            <div className="flex gap-16">
              <div>
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-cream-300/50">
                  Product
                </h4>
                <ul className="space-y-2">
                  {NAV_LINKS.map((link) => (
                    <li key={link.href}>
                      <button
                        type="button"
                        onClick={() => scrollTo(link.href)}
                        className="text-sm text-cream-300/70 transition-colors hover:text-cream-50"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-cream-300/50">
                  Connect
                </h4>
                <div className="flex gap-3">
                  {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-charcoal-light/50 text-cream-300/70 transition-colors hover:bg-sage-600 hover:text-white"
                      aria-label="Social link"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-cream-300/10 pt-8">
            <p className="text-center text-xs leading-relaxed text-cream-300/40">
              Flexi is a micro-insurance product offered under MAS&apos;s insurtech regulatory sandbox.
              Terms and conditions apply.
            </p>
            <p className="mt-3 text-center text-xs text-cream-300/30">
              © {new Date().getFullYear()} Flexi. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
