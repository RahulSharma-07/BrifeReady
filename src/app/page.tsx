import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  FileText,
  ScanSearch,
} from 'lucide-react';
import styles from './landing-page.module.css';

const FLOW = [
  {
    number: '01',
    title: 'Submit the request.',
    description: 'Bring the original client message, notes, or email into one clear workspace.',
    icon: FileText,
  },
  {
    number: '02',
    title: 'Identify gaps and clarify requirements.',
    description: 'Review what is clear, what is missing, and what needs a client decision.',
    icon: ScanSearch,
  },
  {
    number: '03',
    title: 'Generate an actionable project brief.',
    description: 'Shape confirmed scope, deliverables, and open decisions into a useful plan.',
    icon: Check,
  },
];

function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={footer ? styles.footerLogo : styles.logo}
      href="/"
      aria-label="BriefReady home"
    >
      <Image
        src="/logo.svg"
        alt="BriefReady"
        width={1280}
        height={853}
        priority={!footer}
      />
    </Link>
  );
}

export default function HomePage() {
  const [initialText] = useState('');

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <header className={styles.header}>
          <nav className={styles.navigation} aria-label="Main navigation">
            <BrandLogo />
            <div className={styles.navLinks}>
              <a href="#product-preview">Product</a>
              <a href="#how-it-works">How it works</a>
            </div>
            <div className={styles.navActions}>
              <Link className={styles.loginLink} href="/login">Log in</Link>
              <Link className={styles.navCta} href="/signup">Get started <ArrowRight size={14} /></Link>
            </div>
          </nav>
        </header>

        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span /> A better beginning for every project</p>
            <h1 id="hero-title">Clarity before creation.</h1>
            <h2>Build with confidence.</h2>
            <p className={styles.heroDescription}>
              Turn unclear client requests into structured, actionable project briefs.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/signup">
                Get started <ArrowRight size={16} />
              </Link>
              <a className={styles.secondaryButton} href="#how-it-works">
                See how it works <ArrowDownRight size={16} />
              </a>
            </div>
          </div>

          <div className={styles.heroArtwork}>
            <div className={styles.glassScene} aria-hidden="true">
              <span className={styles.glassOrb} />
              <span className={styles.glassCore} />
              <span className={styles.reededPrism} />
              <span className={styles.prismGlint} />
            </div>
            <aside className={styles.interfacePreview} aria-label="Static preview of a BriefReady requirement analysis">
            <div className={styles.interfaceTopbar}>
              <div className={styles.windowMarks}><i /><i /><i /></div>
              <span>NEW PROJECT / 01</span>
              <span className={styles.analysisState}><span /> ANALYSIS COMPLETE</span>
            </div>
            <div className={styles.interfaceBody}>
              <div className={styles.interfaceHeading}>
                <div>
                  <p className={styles.interfaceKicker}>PROJECT ANALYSIS</p>
                  <h3>Website redesign</h3>
                </div>
                <span className={styles.projectMark}><ScanSearch size={16} /></span>
              </div>

              <div className={styles.requestQuote}>
                <span>CLIENT REQUEST</span>
                <p>“We need a new site that feels more modern. Ideally, we’d launch this spring.”</p>
              </div>

              <div className={styles.analysisRows}>
                <div className={styles.analysisRow}>
                  <span className={styles.rowIcon}><CircleCheck size={14} /></span>
                  <span className={styles.rowLabel}>Clear</span>
                  <p>Responsive website</p>
                  <span className={styles.rowCount}>04</span>
                </div>
                <div className={styles.analysisRow}>
                  <span className={styles.rowIcon}><CircleHelp size={14} /></span>
                  <span className={styles.rowLabel}>Unclear</span>
                  <p>“Modern” visual direction</p>
                  <span className={styles.rowCount}>02</span>
                </div>
                <div className={styles.analysisRow}>
                  <span className={styles.rowIcon}><CircleAlert size={14} /></span>
                  <span className={styles.rowLabel}>Missing</span>
                  <p>Target launch date</p>
                  <span className={styles.rowCount}>03</span>
                </div>
              </div>

              <div className={styles.interfaceFoot}>
                <span><Check size={13} /> Questions ready to review</span>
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
            <blockquote>
              “We’d like to refresh the site. Make it feel more modern and launch by spring. Maybe add a shop, too.”
            </blockquote>
            <p className={styles.stageNote}>A starting point, not yet a scope.</p>
          </article>

          <div className={styles.stageConnector} aria-hidden="true"><ArrowRight size={16} /></div>

          <article className={styles.transformationStep}>
            <div className={styles.stageHeading}><span>02</span><p>REQUIREMENT ANALYSIS</p></div>
            <div className={styles.finding}>
              <CircleCheck size={15} />
              <p><strong>Clear</strong><span>Website refresh</span></p>
            </div>
            <div className={styles.finding}>
              <CircleHelp size={15} />
              <p><strong>Unclear</strong><span>“Modern” visual direction</span></p>
            </div>
            <div className={styles.finding}>
              <CircleAlert size={15} />
              <p><strong>Missing</strong><span>Shop scope and launch date</span></p>
            </div>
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

      <section className={styles.closingSection} aria-labelledby="closing-title">
        <div className={styles.closingMessage}>
          <p className={styles.sectionLabel}>GOOD WORK STARTS WITH GOOD UNDERSTANDING</p>
          <h2 id="closing-title">Make space for the work<br />that matters.</h2>
          <p>Start your next project with a shared understanding of what comes next.</p>
          <Link className={styles.primaryButton} href="/signup">
            Get started <ArrowRight size={16} />
          </Link>
        </div>
        <footer className={styles.footer}>
          <div className={styles.footerBrand}>
            <BrandLogo footer />
            <p>Clarity before creation.</p>
          </div>
          <nav className={styles.footerLinks} aria-label="Footer navigation">
            <Link href="/login">Log in</Link>
            <Link href="/signup">Get started</Link>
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
