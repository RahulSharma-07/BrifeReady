import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDownRight, ArrowRight, Check, CircleAlert, CircleCheck, CircleHelp,
  FileText, ScanSearch, Zap, Shield, Clock, Users, Star, ChevronDown,
  CheckCircle, AlertTriangle, HelpCircle, Copy, Download,
} from 'lucide-react';
import styles from './landing-page.module.css';

const FLOW = [
  { number: '01', title: 'Submit the request.', description: 'Bring the original client message, notes, or email into one clear workspace.', icon: FileText },
  { number: '02', title: 'Identify gaps and clarify requirements.', description: 'Review what is clear, what is missing, and what needs a client decision.', icon: ScanSearch },
  { number: '03', title: 'Generate an actionable project brief.', description: 'Shape confirmed scope, deliverables, and open decisions into a useful plan.', icon: Check },
];

const FEATURES = [
  { icon: CheckCircle, color: '#5e9279', title: 'Requirement Clarity', desc: 'AI automatically separates what your client confirmed, what\'s ambiguous, and what\'s missing entirely — before you write a single line of code.' },
  { icon: AlertTriangle, color: '#b3834d', title: 'Scope Boundary Checker', desc: 'Detect open-ended requests, undefined timelines, and hidden deliverables. Get recommended boundary clauses for each risk.' },
  { icon: FileText, color: '#665493', title: 'Editable Project Brief', desc: 'Generate a professional project brief from confirmed requirements only. Edit sections, export to PDF, and share with clients.' },
  { icon: HelpCircle, color: '#8773ad', title: 'Vague Term Detection', desc: 'Words like "modern", "simple", and "ASAP" are automatically flagged with clarification prompts so nothing gets lost in translation.' },
  { icon: Copy, color: '#5e82a3', title: 'Client Questions', desc: 'Get a prioritised list of questions to send your client. Copy individually or export as a professional follow-up message.' },
  { icon: Download, color: '#7a6ea8', title: 'PDF Export', desc: 'Export your project brief as a clean, shareable PDF. Ready to send to clients or save in your project management tool.' },
];

const STATS = [
  { value: '10x', label: 'Faster brief creation' },
  { value: '< 30s', label: 'AI analysis time' },
  { value: '100%', label: 'Free to try' },
  { value: '5 min', label: 'From message to brief' },
];

const TESTIMONIALS = [
  { name: 'Sarah Chen', role: 'Freelance Web Developer', quote: 'BriefReady saved me from a nightmare scope creep situation. The client said "make it modern" — the tool immediately flagged it and gave me the exact question to ask.', rating: 5 },
  { name: 'Marcus Webb', role: 'UI/UX Designer', quote: 'I used to spend hours rewriting client emails into proper briefs. Now it takes five minutes and the AI spots things I would have missed entirely.', rating: 5 },
  { name: 'Priya Nair', role: 'Product Manager', quote: 'The scope boundary checker is genuinely impressive. It found three hidden deliverables in one client message and gave me boundary clauses I could actually use.', rating: 5 },
];

const FAQS = [
  { q: 'Do I need an account to use BriefReady?', a: 'No. You can paste a client request and generate a full analysis without signing up. Create an account to save your briefs and access them later.' },
  { q: 'What AI powers the analysis?', a: 'BriefReady uses Groq (Llama), Google Gemini, or OpenAI GPT — whichever is configured. The analysis is fast, accurate, and returns structured JSON that is validated before display.' },
  { q: 'Is my client data stored?', a: 'Guest sessions are entirely client-side. Signed-in users can optionally save briefs to their account. No data is stored without your explicit action.' },
  { q: 'Can I export the brief?', a: 'Yes. Every generated brief can be exported as a PDF, copied as plain text, or saved to your account for future editing.' },
  { q: 'What is the Scope Boundary Checker?', a: 'It is an AI-powered feature that reads the client message and flags risky phrases — undefined timelines, open-ended requirements, unlimited revision expectations — and gives you boundary clauses to handle them professionally.' },
];

function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={footer ? styles.footerLogo : styles.logo} href="/" aria-label="BriefReady home">
      <Image src="/logo.svg" alt="BriefReady" width={1280} height={853} priority={!footer} />
    </Link>
  );
}

export default function LandingPage() {
  return (
    <main className={styles.page}>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className={styles.hero} aria-labelledby="hero-title">
        <header className={styles.header}>
          <nav className={styles.navigation} aria-label="Main navigation">
            <BrandLogo />
            <div className={styles.navLinks}>
              <a href="#features">Features</a>
              <a href="#how-it-works">How it works</a>
              <a href="#testimonials">Reviews</a>
              <a href="#faq">FAQ</a>
            </div>
            <div className={styles.navActions}>
              <Link className={styles.loginLink} href="/login">Log in</Link>
              <Link className={styles.navCta} href="/signup">Get started free <ArrowRight size={14} /></Link>
            </div>
          </nav>
        </header>

        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span /> Stop guessing. Start building with clarity.</p>
            <h1 id="hero-title">Clarity before creation.</h1>
            <h2>Build with confidence.</h2>
            <p className={styles.heroDescription}>
              Turn unclear client requests into structured, actionable project briefs — in under 30 seconds. AI-powered analysis that finds what&apos;s confirmed, what&apos;s vague, and what&apos;s missing.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/signup">
                Get started free <ArrowRight size={16} />
              </Link>
              <a className={styles.secondaryButton} href="#features">
                See features <ArrowDownRight size={16} />
              </a>
            </div>
            <div className={styles.heroBadges}>
              <span><Check size={12} /> No credit card</span>
              <span><Check size={12} /> Free to try</span>
              <span><Check size={12} /> Works instantly</span>
            </div>
          </div>

          <div className={styles.heroArtwork}>
            <div className={styles.glassScene} aria-hidden="true">
              <span className={styles.glassOrb} />
              <span className={styles.glassCore} />
              <span className={styles.reededPrism} />
              <span className={styles.prismGlint} />
            </div>
            <aside className={styles.interfacePreview} aria-label="BriefReady preview">
              <div className={styles.interfaceTopbar}>
                <div className={styles.windowMarks}><i /><i /><i /></div>
                <span>NEW PROJECT / 01</span>
                <span className={styles.analysisState}><span /> ANALYSIS COMPLETE</span>
              </div>
              <div className={styles.interfaceBody}>
                <div className={styles.interfaceHeading}>
                  <div>
                    <p className={styles.interfaceKicker}>PROJECT ANALYSIS</p>
                    <h3>E-commerce website</h3>
                  </div>
                  <span className={styles.projectMark}><ScanSearch size={16} /></span>
                </div>
                <div className={styles.requestQuote}>
                  <span>CLIENT REQUEST</span>
                  <p>&ldquo;I need a modern e-commerce site for my clothing brand with payment integration. Make it simple and deliver it ASAP.&rdquo;</p>
                </div>
                <div className={styles.analysisRows}>
                  <div className={styles.analysisRow}>
                    <span className={styles.rowIcon}><CircleCheck size={14} /></span>
                    <span className={styles.rowLabel}>Clear</span>
                    <p>E-commerce + payments</p>
                    <span className={styles.rowCount}>03</span>
                  </div>
                  <div className={styles.analysisRow}>
                    <span className={styles.rowIcon}><CircleHelp size={14} /></span>
                    <span className={styles.rowLabel}>Unclear</span>
                    <p>&ldquo;Modern&rdquo; + &ldquo;simple&rdquo;</p>
                    <span className={styles.rowCount}>02</span>
                  </div>
                  <div className={styles.analysisRow}>
                    <span className={styles.rowIcon}><CircleAlert size={14} /></span>
                    <span className={styles.rowLabel}>Missing</span>
                    <p>Timeline, budget, pages</p>
                    <span className={styles.rowCount}>04</span>
                  </div>
                </div>
                <div className={styles.interfaceFoot}>
                  <span><Check size={13} /> Scope risks detected</span>
                  <span>01 / 03</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
        <div className={styles.heroFootnote}>
          <span>BRIEFREADY</span>
          <span>Make the next step the right one.</span>
          <span>SCROLL TO EXPLORE <ArrowDownRight size={13} /></span>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────── */}
      <section className={styles.statsSection} aria-label="Product statistics">
        <div className={styles.statsGrid}>
          {STATS.map(({ value, label }) => (
            <div key={label} className={styles.statItem}>
              <span className={styles.statValue}>{value}</span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────── */}
      <section id="features" className={styles.featuresSection} aria-labelledby="features-title">
        <div className={styles.featuresSectionInner}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>EVERYTHING YOU NEED</p>
            <h2 id="features-title">From unclear request<br /><span>to confident plan.</span></h2>
            <p className={styles.sectionDesc}>Six tools that work together to give freelancers and small teams a clear foundation before the work begins.</p>
          </div>
          <div className={styles.featuresGrid}>
            {FEATURES.map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className={styles.featureCard}>
                <div className={styles.featureIcon} style={{ color }}>
                  <Icon size={18} strokeWidth={1.6} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS (product preview) ───────────────────────── */}
      <section id="product-preview" className={styles.productSection} aria-labelledby="product-title">
        <div className={styles.sectionIntro}>
          <p className={styles.sectionLabel}>FROM FIRST MESSAGE TO SHARED PLAN</p>
          <h2 id="product-title">A vague request.<br /><span>A brief with direction.</span></h2>
          <p className={styles.sectionDescription}>
            See the full picture before the work begins: what your client said, what still needs clarity, and what you can confidently plan.
          </p>
        </div>
        <div className={styles.transformation}>
          <article className={styles.transformationStep}>
            <div className={styles.stageHeading}><span>01</span><p>THE REQUEST</p></div>
            <blockquote>&ldquo;We&apos;d like to refresh the site. Make it feel more modern and launch by spring. Maybe add a shop, too.&rdquo;</blockquote>
            <p className={styles.stageNote}>A starting point, not yet a scope.</p>
          </article>
          <div className={styles.stageConnector} aria-hidden="true"><ArrowRight size={16} /></div>
          <article className={styles.transformationStep}>
            <div className={styles.stageHeading}><span>02</span><p>REQUIREMENT ANALYSIS</p></div>
            <div className={styles.finding}><CircleCheck size={15} /><p><strong>Clear</strong><span>Website refresh</span></p></div>
            <div className={styles.finding}><CircleHelp size={15} /><p><strong>Unclear</strong><span>&ldquo;Modern&rdquo; visual direction</span></p></div>
            <div className={styles.finding}><CircleAlert size={15} /><p><strong>Missing</strong><span>Shop scope and launch date</span></p></div>
            <p className={styles.stageNote}>Client questions bring the open decisions into focus.</p>
          </article>
          <div className={styles.stageConnector} aria-hidden="true"><ArrowRight size={16} /></div>
          <article className={`${styles.transformationStep} ${styles.briefStep}`}>
            <div className={styles.stageHeading}><span>03</span><p>PROJECT BRIEF</p></div>
            <div className={styles.briefExcerpt}>
              <span>PROJECT OVERVIEW</span>
              <h3>Website refresh</h3>
              <p>A responsive refresh, with scope shaped around confirmed requirements.</p>
              <div className={styles.briefRule} />
              <span>CONFIRMED SCOPE</span>
              <p className={styles.scopeLine}><Check size={13} /> Responsive website refresh</p>
              <div className={styles.briefRule} />
              <span>OPEN DECISIONS</span>
              <p className={styles.openDecision}>E-commerce scope · Target launch date</p>
            </div>
          </article>
        </div>
      </section>

      {/* ── HOW IT WORKS (steps) ─────────────────────────────────── */}
      <section id="how-it-works" className={styles.processSection} aria-labelledby="process-title">
        <div className={styles.processIntro}>
          <p className={styles.sectionLabel}>THOUGHTFUL BY DESIGN</p>
          <h2 id="process-title">Three steps to a<br /><span>more certain start.</span></h2>
        </div>
        <ol className={styles.steps}>
          {FLOW.map(({ number, title, description, icon: Icon }) => (
            <li className={styles.step} key={number}>
              <div className={styles.stepTop}>
                <span className={styles.stepNumber}>{number}</span>
                <Icon size={18} strokeWidth={1.6} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────── */}
      <section id="testimonials" className={styles.testimonialsSection} aria-labelledby="testimonials-title">
        <div className={styles.testimonialsSectionInner}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>TRUSTED BY FREELANCERS</p>
            <h2 id="testimonials-title">Real people.<br /><span>Real clarity.</span></h2>
          </div>
          <div className={styles.testimonialsGrid}>
            {TESTIMONIALS.map(({ name, role, quote, rating }) => (
              <article key={name} className={styles.testimonialCard}>
                <div className={styles.testimonialStars}>
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} size={12} fill="#e8c84a" color="#e8c84a" />
                  ))}
                </div>
                <blockquote className={styles.testimonialQuote}>&ldquo;{quote}&rdquo;</blockquote>
                <footer className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar}>{name[0]}</div>
                  <div>
                    <strong>{name}</strong>
                    <span>{role}</span>
                  </div>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section id="faq" className={styles.faqSection} aria-labelledby="faq-title">
        <div className={styles.faqSectionInner}>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>COMMON QUESTIONS</p>
            <h2 id="faq-title">Everything you<br /><span>need to know.</span></h2>
          </div>
          <div className={styles.faqList}>
            {FAQS.map(({ q, a }) => (
              <details key={q} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>
                  {q}
                  <ChevronDown size={16} className={styles.faqChevron} />
                </summary>
                <p className={styles.faqAnswer}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA + FOOTER ─────────────────────────────────────────── */}
      <section className={styles.closingSection} aria-labelledby="closing-title">
        <div className={styles.closingMessage}>
          <p className={styles.sectionLabel}>GOOD WORK STARTS WITH GOOD UNDERSTANDING</p>
          <h2 id="closing-title">Make space for the work<br />that matters.</h2>
          <p>Start your next project with a shared understanding of what comes next. Free to try, no account required.</p>
          <div className={styles.closingActions}>
            <Link className={styles.primaryButton} href="/signup">
              Create free account <ArrowRight size={16} />
            </Link>
            <Link className={styles.secondaryButton} href="/login">
              Sign in
            </Link>
          </div>
        </div>
        <footer className={styles.footer}>
          <div className={styles.footerBrand}>
            <BrandLogo footer />
            <p>Clarity before creation.</p>
          </div>
          <nav className={styles.footerLinks} aria-label="Footer navigation">
            <Link href="/login">Log in</Link>
            <Link href="/signup">Get started</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/projects">Your briefs</Link>
          </nav>
          <div className={styles.footerBase}>
            <span>© {new Date().getFullYear()} BriefReady</span>
            <span>Built for better beginnings.</span>
          </div>
        </footer>
      </section>
    </main>
  );
}
