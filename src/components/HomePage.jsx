import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  AnimatePresence,
} from 'framer-motion';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import SEOHead from './SEOHead.jsx';
import NewsletterSubscription from './NewsletterSubscription.jsx';
import ArtisticBubbleCanvas from './ArtisticBubbleCanvas.jsx';
import ZenBreathingOrb from './ZenBreathingOrb.jsx';
import {
  Droplets,
  Scale,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Activity,
  Lock,
  BookOpen,
  Cpu,
  Radar,
  Sliders,
  ChevronDown,
  Zap,
  Orbit,
  Wand2,
  TrendingUp,
  Landmark,
} from 'lucide-react';

// Magnetic Cursor-Attracting Button (Organic Spring Physics)
function MagneticButton({ children, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.22);
    y.set(dy * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.96 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

// 3D Holographic Glass Card with Dual-Layer Specular Spotlight
function HolographicGlassCard({ tool, index }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 210, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 210, damping: 22 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    rotateX.set(((y - centerY) / centerY) * -6);
    rotateY.set(((x - centerX) / centerX) * 6);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${tool.glowColor}, transparent 70%)`;
  const borderGlow = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, ${tool.rimColor}, transparent 75%)`;
  const IconComponent = tool.icon;

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 34, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
      }}
      className={`group relative flex flex-col justify-between p-6 sm:p-8 rounded-[28px] glass-panel glass-shimmer transition-shadow duration-500 hover:shadow-2xl ${tool.accentBorder}`}
    >
      {/* Dynamic Iridescent Rim Light */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: borderGlow, padding: '1px' }}
      />

      {/* Cursor-Tracking Internal Glass Refraction */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlight }}
      />

      {/* Ambient Corner Light Orb */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full blur-3xl opacity-25 group-hover:opacity-45 transition-opacity duration-500 ${tool.orbBg}`}
      />

      <div className="relative z-10 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <motion.div
            whileHover={{ scale: 1.12, rotate: -6 }}
            transition={{ type: 'spring', stiffness: 360, damping: 16 }}
            className={`p-4 rounded-2xl border shadow-sm ${tool.iconStyle}`}
          >
            <IconComponent className="h-7 w-7" />
          </motion.div>

          <span
            className={`text-[11px] font-bold px-3 py-1 rounded-full border flex items-center gap-1.5 backdrop-blur-md ${tool.badgeStyle}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${tool.dotColor}`} />
            {tool.badge}
          </span>
        </div>

        <div>
          <h3 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
            {tool.title}
          </h3>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            {tool.description}
          </p>
        </div>

        {/* Frosted Mini Telemetry Readouts */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          {tool.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/30 dark:border-white/10 bg-background/55 backdrop-blur-md px-3.5 py-2.5"
            >
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {metric.label}
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-foreground">
                {metric.value}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-border/60 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
            Core Capabilities
          </span>
          <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
            {tool.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 size={15} className={`${tool.checkColor} shrink-0 mt-0.5`} />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative z-10 pt-6 mt-6 border-t border-border/60">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link
            to={tool.path}
            className={`w-full glass-shimmer inline-flex items-center justify-center gap-2 font-semibold px-5 py-3.5 rounded-2xl shadow-lg transition-all text-sm ${tool.ctaStyle}`}
          >
            {tool.ctaText}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
          </Link>
        </motion.div>
      </div>
    </motion.article>
  );
}

const HomePage = () => {
  const [activePreview, setActivePreview] = useState('period');
  const [previewCycleLen, setPreviewCycleLen] = useState(28);
  const [previewBmiWeight, setPreviewBmiWeight] = useState(68);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [bubblesEnabled, setBubblesEnabled] = useState(true);
  const [bubbleMood, setBubbleMood] = useState('aurora');

  const marqueeItems = [
    'WHO Clinical BMI & BRI Formulas',
    'ACOG 14-Day Luteal Ovulation Model',
    '100% Private Browser-Side Computation',
    'Move Mouse for Glass Bubble Trails',
    'Click Anywhere for Prism Bubble Burst',
    'Ponderal Index & WHtR Screening',
    '6-Month Predictive Period Calendar',
    'FDA GLP-1 Clinical Eligibility Guide',
  ];

  // Live calculations for the interactive hero glass console
  const ovulationDay = Math.max(7, previewCycleLen - 14);
  const fertileStart = Math.max(1, ovulationDay - 5);
  const fertileEnd = Math.min(previewCycleLen, ovulationDay + 1);
  const cycleArcRatio = ovulationDay / previewCycleLen;

  // Height fixed at 1.70m for quick interactive homepage preview
  const demoBmi = +(previewBmiWeight / (1.7 * 1.7)).toFixed(1);
  const demoBmiPercent = Math.min(1, Math.max(0.08, (demoBmi - 15) / 22));
  const demoBmiStatus =
    demoBmi < 18.5
      ? { label: 'Underweight', color: '#38bdf8', textClass: 'text-sky-500' }
      : demoBmi < 25
        ? { label: 'Healthy Zone', color: '#10b981', textClass: 'text-emerald-500' }
        : demoBmi < 30
          ? { label: 'Overweight', color: '#f59e0b', textClass: 'text-amber-500' }
          : { label: 'Obese Range', color: '#f43f5e', textClass: 'text-rose-500' };

  // Scroll Progress Bar + Hero Parallax Depth
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const orbParallaxY = useTransform(heroScroll, [0, 1], [0, 90]);
  const ringParallaxY = useTransform(heroScroll, [0, 1], [0, -60]);

  // Interactive Cursor-Tracking Specular Aura
  const heroX = useMotionValue(50);
  const heroY = useMotionValue(30);
  const smoothHeroX = useSpring(heroX, { stiffness: 80, damping: 22 });
  const smoothHeroY = useSpring(heroY, { stiffness: 80, damping: 22 });
  const heroAura = useMotionTemplate`radial-gradient(680px circle at ${smoothHeroX}% ${smoothHeroY}%, rgba(244, 63, 94, 0.12), rgba(14, 165, 233, 0.11) 35%, rgba(16, 185, 129, 0.08) 60%, transparent 78%)`;

  const handleHeroMouseMove = (e) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    heroX.set(((e.clientX - rect.left) / rect.width) * 100);
    heroY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const calculators = [
    {
      id: 'period-calculator',
      title: 'Period Calculator & Ovulation Calendar',
      badge: 'ACOG & NHS Guided',
      path: '/period-calculator',
      icon: Droplets,
      accentBorder: 'hover:border-rose-500/60',
      iconStyle: 'text-rose-500 bg-rose-500/15 border-rose-500/25',
      badgeStyle: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30',
      dotColor: 'bg-rose-500',
      checkColor: 'text-rose-500',
      orbBg: 'bg-rose-500',
      glowColor: 'rgba(244, 63, 94, 0.14)',
      rimColor: 'rgba(244, 63, 94, 0.45)',
      ctaStyle: 'bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white shadow-rose-500/25',
      description:
        'Scientific menstrual cycle predictor estimating upcoming period dates, 6-day fertile window, peak ovulation day, and evidence-based dysmenorrhea cramp relief protocols.',
      metrics: [
        { label: 'Forecast Horizon', value: '6-Month Calendar' },
        { label: 'Clinical Model', value: '14-Day Luteal Phase' },
      ],
      features: [
        'Interactive calendar highlighting flow days, fertile window & ovulation',
        '6-month predictive cycle forecast & estimated conception dates',
        '14-day luteal phase scientific ovulation calculation model',
        'Evidence-based cramp relief guide & ACOG/NHS clinical checklists',
      ],
      ctaText: 'Launch Period & Ovulation Calculator',
    },
    {
      id: 'bmi-calculator',
      title: 'Smart BMI & Body Roundness Index (BRI) Calculator',
      badge: 'WHO & CDC Standards',
      path: '/bmi-calculator',
      icon: Scale,
      accentBorder: 'hover:border-emerald-500/60',
      iconStyle: 'text-emerald-500 bg-emerald-500/15 border-emerald-500/25',
      badgeStyle: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
      dotColor: 'bg-emerald-500',
      checkColor: 'text-emerald-500',
      orbBg: 'bg-emerald-500',
      glowColor: 'rgba(16, 185, 129, 0.14)',
      rimColor: 'rgba(16, 185, 129, 0.45)',
      ctaStyle: 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-500/25',
      description:
        'Clinical body composition calculator supporting Metric & Imperial units, Body Roundness Index (BRI), Ponderal Index, WHO Asian cutoffs, and GLP-1 medication eligibility screening.',
      metrics: [
        { label: 'Biometric Indices', value: 'BMI, BRI, WHtR & PI' },
        { label: 'Unit Support', value: 'Metric & Imperial' },
      ],
      features: [
        'Instant Metric (kg/cm) & Imperial (lbs/ft-in) calculations',
        'Live color-coded BMI gauge meter with animated needle',
        'Body Roundness Index (BRI) & Waist-to-Height Ratio (WHtR)',
        'Optimal healthy weight range & GLP-1 / bariatric screening guide',
      ],
      ctaText: 'Launch Smart BMI & BRI Calculator',
    },
    {
      id: 'compound-interest-calculator',
      title: 'Compound Interest & Wealth Growth Calculator',
      badge: 'SIP & $1M Milestone',
      path: '/compound-interest-calculator',
      icon: TrendingUp,
      accentBorder: 'hover:border-amber-500/60',
      iconStyle: 'text-amber-500 bg-amber-500/15 border-amber-500/25',
      badgeStyle: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
      dotColor: 'bg-amber-500',
      checkColor: 'text-amber-500',
      orbBg: 'bg-amber-500',
      glowColor: 'rgba(245, 158, 11, 0.14)',
      rimColor: 'rgba(245, 158, 11, 0.45)',
      ctaStyle: 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white shadow-amber-500/25',
      description:
        'Interactive wealth compounding and monthly SIP calculator featuring a glowing Recharts growth curve, Rule of 72 doubling speed, inflation adjustment, and your When You Hit $1M milestone.',
      metrics: [
        { label: 'Compounding', value: 'Daily / Monthly / Yr' },
        { label: 'Visualizations', value: 'Live Growth Curve' },
      ],
      features: [
        'Interactive monthly SIP & lump-sum sliders across 5 currencies',
        'Glowing Recharts exponential wealth vs. contributions graph',
        'Dynamic "When You Hit $1M" milestone & Rule of 72 badge',
        'Inflation-adjusted real purchasing power & full yearly table',
      ],
      ctaText: 'Launch Compound Interest Calculator',
    },
    {
      id: 'loan-emi-calculator',
      title: 'Loan & EMI Prepayment Calculator',
      badge: 'Home, Gold & Business',
      path: '/loan-emi-calculator',
      icon: Landmark,
      accentBorder: 'hover:border-sky-500/60',
      iconStyle: 'text-sky-500 bg-sky-500/15 border-sky-500/25',
      badgeStyle: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30',
      dotColor: 'bg-sky-500',
      checkColor: 'text-sky-500',
      orbBg: 'bg-sky-500',
      glowColor: 'rgba(14, 165, 233, 0.14)',
      rimColor: 'rgba(14, 165, 233, 0.45)',
      ctaStyle: 'bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white shadow-sky-500/25',
      description:
        'All-in-one EMI and Home Loan Prepayment calculator supporting Home, Gold, Car, Personal, Business & Education loans with dual amortization curves and interest-savings simulator.',
      metrics: [
        { label: 'Loan Modes', value: '6 Types + 6 Currencies' },
        { label: 'Prepayment Engine', value: 'Live Interest Saved' },
      ],
      features: [
        '1-click modes for Home, Gold, Car, Personal, Business & Education loans',
        'Interactive Extra Monthly Prepayment & Lump Sum savings engine',
        'Dual Recharts payoff curve: Standard vs. Prepayment balance',
        'Full year-by-year amortization schedule & HELOC comparison guide',
      ],
      ctaText: 'Launch Loan & EMI Calculator',
    },
  ];

  const faqs = [
    {
      q: 'How accurate is the Period & Ovulation Calculator?',
      a: 'Our Period Calculator uses the clinical 14-day luteal phase model recommended by ACOG and NHS guidance to forecast your next 6 menstrual cycles, peak ovulation day, and 6-day fertile window based on your personal cycle length and last period date.',
    },
    {
      q: 'Why does the Smart BMI Calculator also measure Body Roundness Index (BRI)?',
      a: 'Standard BMI only uses height and weight and cannot distinguish muscle from visceral abdominal fat. Body Roundness Index (BRI) incorporates waist circumference relative to height, offering a more accurate clinical indicator of cardiometabolic risk.',
    },
    {
      q: 'Is my personal health data stored or shared when I use these calculators?',
      a: 'No. Every calculation runs 100% locally inside your web browser. Your cycle dates, height, weight, and waist measurements are never uploaded to external servers or sold to third parties.',
    },
    {
      q: 'Can these calculators replace a medical diagnosis from a doctor?',
      a: 'No. All tools on Daily Science News are designed for educational and clinical screening awareness only. Always consult a qualified healthcare professional for diagnosis, fertility planning, or weight-management prescriptions.',
    },
  ];

  const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://sciencenewshub.click/#website',
        name: 'Daily Science News - Clinical Health Calculators',
        url: 'https://sciencenewshub.click/',
        description:
          'Free, evidence-based interactive health calculators including the Period & Ovulation Calculator and Smart BMI & Body Roundness Index (BRI) Calculator.',
      },
      {
        '@type': 'ItemList',
        name: 'Interactive Clinical Health Calculators',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Period Calculator & Ovulation Calendar',
            url: 'https://sciencenewshub.click/period-calculator',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Smart BMI & Body Roundness Index (BRI) Calculator',
            url: 'https://sciencenewshub.click/bmi-calculator',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Health Tools Directory',
            url: 'https://sciencenewshub.click/health-tools',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20 overflow-x-clip">
        <SEOHead
          title="Clinical Health Calculators - Period Calculator & Smart BMI / BRI Calculator"
          description="Free, evidence-based interactive health calculators: track menstrual cycles and ovulation with our Period Calculator, or measure BMI, Body Roundness Index (BRI), and healthy weight ranges."
          keywords="period calculator, ovulation calculator, menstrual cycle predictor, smart bmi calculator, body roundness index calculator, bri calculator, clinical health tools"
          canonicalUrl="https://sciencenewshub.click/"
          ogType="website"
          schema={homeSchema}
        />

        {/* Interactive Glass Bubble Scatter & Click-Burst Canvas */}
        <ArtisticBubbleCanvas enabled={bubblesEnabled} mood={bubbleMood} />

        {/* Luminous Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-rose-500 via-sky-500 to-emerald-500"
          style={{ scaleX }}
        />

        {/* Floating Artistic FX Control Pill (Bottom-Right) */}
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-1.5 p-1.5 rounded-full glass-pill shadow-xl">
          <button
            type="button"
            onClick={() => setBubblesEnabled((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${bubblesEnabled
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
              }`}
            title="Toggle interactive mouse glass bubbles"
          >
            <Wand2 size={12} />
            {bubblesEnabled ? 'Bubbles ON' : 'Bubbles OFF'}
          </button>

          {bubblesEnabled && (
            <div className="flex items-center gap-1 pr-1">
              {[
                { id: 'aurora', dot: 'bg-gradient-to-tr from-rose-500 to-emerald-400', label: 'Aurora' },
                { id: 'prism', dot: 'bg-gradient-to-tr from-indigo-500 to-amber-400', label: 'Prism' },
                { id: 'neon', dot: 'bg-gradient-to-tr from-cyan-400 to-fuchsia-500', label: 'Neon' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setBubbleMood(m.id)}
                  aria-label={`Switch bubble color mood to ${m.label}`}
                  title={`${m.label} Mood`}
                  className={`h-5 w-5 rounded-full ${m.dot} transition-transform cursor-pointer ${bubbleMood === m.id ? 'scale-115 ring-2 ring-foreground/60' : 'opacity-65 hover:opacity-100'
                    }`}
                />
              ))}
            </div>
          )}
        </div>

        <Header />

        {/* Frosted Telemetry Trust Bar */}
        <div className="bg-primary/5 backdrop-blur-md border-b py-2.5 px-4 text-xs md:text-sm text-center text-muted-foreground flex items-center justify-center gap-4 flex-wrap">
          <span className="flex items-center gap-1.5 font-medium text-foreground">
            <ShieldCheck size={15} className="text-primary" /> WHO, CDC, ACOG &amp; NHS Guided Formulas
          </span>
          <span className="hidden md:inline text-muted-foreground/40">•</span>
          <span className="flex items-center gap-1.5">
            <Zap size={14} className="text-emerald-500" /> Instant Client-Side Biometrics
          </span>
          <span className="hidden md:inline text-muted-foreground/40">•</span>
          <Link to="/about" className="text-primary font-semibold hover:underline">
            Editorial Standards &amp; About Us
          </Link>
        </div>

        <main className="flex-1">
          {/* Artistic Glassmorphism & Kinetic Hero Section */}
          <section
            ref={heroRef}
            onMouseMove={handleHeroMouseMove}
            className="relative overflow-hidden py-14 md:py-24 border-b bg-background"
          >
            {/* Morphing Liquid Aurora Orbs with Scroll Parallax */}
            <motion.div
              aria-hidden="true"
              style={{ y: orbParallaxY }}
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="aurora-blob-1 absolute -top-24 -left-24 h-[380px] w-[380px] bg-gradient-to-br from-rose-500/25 via-fuchsia-500/20 to-sky-400/20 blur-3xl" />
              <div className="aurora-blob-2 absolute top-1/4 -right-24 h-[420px] w-[420px] bg-gradient-to-tr from-emerald-500/25 via-teal-400/20 to-sky-500/20 blur-3xl" />
              <div className="aurora-blob-1 absolute -bottom-32 left-1/3 h-[340px] w-[340px] bg-gradient-to-r from-sky-500/20 via-indigo-500/15 to-rose-400/20 blur-3xl" />
            </motion.div>

            {/* Artistic Rotating Orbital Glass Rings */}
            <motion.div
              aria-hidden="true"
              style={{ y: ringParallaxY }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-35 dark:opacity-25"
            >
              <div className="glass-orbit-slow h-[540px] w-[540px] rounded-full border border-dashed border-primary/20 relative">
                <span className="absolute top-6 left-1/2 h-2.5 w-2.5 rounded-full bg-rose-500 shadow-lg shadow-rose-500/60" />
              </div>
              <div className="glass-orbit-reverse absolute h-[740px] w-[740px] rounded-full border border-primary/10">
                <span className="absolute bottom-12 right-20 h-2 w-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/60" />
              </div>
            </motion.div>

            {/* Cursor-Tracking Interactive Specular Aura */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: heroAura }}
            />

            <div className="relative z-10 container mx-auto px-4 max-w-5xl text-center space-y-7">
              {/* Floating Glass Pill Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-primary text-xs font-bold tracking-wider uppercase float-gentle">
                <Radar size={14} className="animate-spin [animation-duration:9s]" />
                Interactive Clinical &amp; Biometric Studio
              </div>

              {/* H1 renders immediately (LCP & SEO safe — never hidden at opacity:0) */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.08]">
                Precision Health Tools,{' '}
                <span className="bg-gradient-to-r from-rose-500 via-sky-500 to-emerald-500 bg-clip-text text-transparent">
                  Beautifully Alive
                </span>
              </h1>

              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Explore interactive biometric science with our{' '}
                <strong className="text-foreground font-semibold">Period &amp; Ovulation Calculator</strong> and{' '}
                <strong className="text-foreground font-semibold">Smart BMI &amp; Body Roundness Index (BRI) Calculator</strong>—crafted with tactile glass precision and guided by WHO, CDC, ACOG &amp; NHS standards.
              </p>

              {/* Magnetic Cursor-Attracting CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <MagneticButton>
                  <Link
                    to="/period-calculator"
                    className="glass-shimmer inline-flex items-center gap-2.5 bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-semibold px-7 py-4 rounded-2xl shadow-xl shadow-rose-500/25 transition-all text-sm"
                  >
                    <Droplets size={18} />
                    Period &amp; Ovulation Calculator
                    <ArrowRight size={16} />
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <Link
                    to="/bmi-calculator"
                    className="glass-shimmer inline-flex items-center gap-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold px-7 py-4 rounded-2xl shadow-xl shadow-emerald-500/25 transition-all text-sm"
                  >
                    <Scale size={18} />
                    Smart BMI &amp; BRI Calculator
                    <ArrowRight size={16} />
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <Link
                    to="/compound-interest-calculator"
                    className="glass-shimmer inline-flex items-center gap-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-semibold px-7 py-4 rounded-2xl shadow-xl shadow-amber-500/25 transition-all text-sm"
                  >
                    <TrendingUp size={18} />
                    Compound Interest &amp; SIP
                    <ArrowRight size={16} />
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <Link
                    to="/loan-emi-calculator"
                    className="glass-shimmer inline-flex items-center gap-2.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-semibold px-7 py-4 rounded-2xl shadow-xl shadow-sky-500/25 transition-all text-sm"
                  >
                    <Landmark size={18} />
                    Loan &amp; EMI Calculator
                    <ArrowRight size={16} />
                  </Link>
                </MagneticButton>
              </div>

              {/* Artistic Frosted Glass Interactive Playground */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 max-w-4xl mx-auto rounded-[30px] glass-panel p-5 sm:p-7 text-left"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/60">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <Orbit size={15} className="text-primary animate-spin [animation-duration:12s]" />
                    Live Interactive Biometric Playground
                  </div>

                  {/* Animated Pill Mode Switcher */}
                  <div className="inline-flex p-1 rounded-2xl bg-background/60 backdrop-blur-md border self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => setActivePreview('period')}
                      className={`relative px-4 py-1.5 rounded-xl text-xs font-bold transition-colors ${activePreview === 'period'
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-muted-foreground hover:text-foreground'
                        }`}
                    >
                      {activePreview === 'period' && (
                        <motion.span
                          layoutId="glassModePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                          className="absolute inset-0 rounded-xl bg-card shadow-sm border border-rose-500/35"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1.5">
                        <Droplets size={13} /> Cycle Ring
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActivePreview('bmi')}
                      className={`relative px-4 py-1.5 rounded-xl text-xs font-bold transition-colors ${activePreview === 'bmi'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-muted-foreground hover:text-foreground'
                        }`}
                    >
                      {activePreview === 'bmi' && (
                        <motion.span
                          layoutId="glassModePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                          className="absolute inset-0 rounded-xl bg-card shadow-sm border border-emerald-500/35"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1.5">
                        <Scale size={13} /> BMI Gauge
                      </span>
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {activePreview === 'period' ? (
                    <motion.div
                      key="period-playground"
                      initial={{ opacity: 0, y: 12, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.99 }}
                      transition={{ duration: 0.28 }}
                      className="pt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                    >
                      {/* Artistic Animated SVG Orbital Cycle Ring */}
                      <div className="md:col-span-5 flex items-center justify-center">
                        <div className="relative h-44 w-44 flex items-center justify-center">
                          <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
                            <circle
                              cx="80"
                              cy="80"
                              r="64"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="12"
                              className="text-muted/40"
                            />
                            <motion.circle
                              cx="80"
                              cy="80"
                              r="64"
                              fill="none"
                              stroke="url(#periodGrad)"
                              strokeWidth="12"
                              strokeLinecap="round"
                              strokeDasharray={2 * Math.PI * 64}
                              animate={{
                                strokeDashoffset: 2 * Math.PI * 64 * (1 - cycleArcRatio),
                              }}
                              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                            />
                            <defs>
                              <linearGradient id="periodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#f43f5e" />
                                <stop offset="55%" stopColor="#ec4899" />
                                <stop offset="100%" stopColor="#38bdf8" />
                              </linearGradient>
                            </defs>
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                              Peak Ovulation
                            </span>
                            <motion.span
                              key={ovulationDay}
                              initial={{ scale: 0.85, opacity: 0.5 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className="text-3xl font-black text-rose-500"
                            >
                              Day {ovulationDay}
                            </motion.span>
                            <span className="text-[11px] font-medium text-muted-foreground">
                              of {previewCycleLen}-day cycle
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Cycle Slider & Readouts */}
                      <div className="md:col-span-7 space-y-4">
                        <div>
                          <div className="flex items-center justify-between text-xs font-bold mb-2">
                            <span className="text-muted-foreground uppercase tracking-wider">
                              Drag Cycle Length
                            </span>
                            <span className="text-rose-500 text-sm font-black">
                              {previewCycleLen} Days
                            </span>
                          </div>
                          <input
                            type="range"
                            min={21}
                            max={35}
                            value={previewCycleLen}
                            onChange={(e) => setPreviewCycleLen(Number(e.target.value))}
                            aria-label="Preview menstrual cycle length in days"
                            className="w-full accent-rose-500 cursor-pointer"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-2xl border border-white/30 dark:border-white/10 bg-background/60 p-3">
                            <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                              6-Day Fertile Window
                            </span>
                            <span className="text-sm font-black text-foreground">
                              Day {fertileStart} – Day {fertileEnd}
                            </span>
                          </div>
                          <div className="rounded-2xl border border-white/30 dark:border-white/10 bg-background/60 p-3">
                            <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                              Luteal Phase
                            </span>
                            <span className="text-sm font-black text-rose-500">
                              14 Days (ACOG)
                            </span>
                          </div>
                        </div>

                        <Link
                          to="/period-calculator"
                          className="inline-flex items-center gap-2 text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline"
                        >
                          Open Full 6-Month Period &amp; Ovulation Calendar <ArrowRight size={14} />
                        </Link>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="bmi-playground"
                      initial={{ opacity: 0, y: 12, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.99 }}
                      transition={{ duration: 0.28 }}
                      className="pt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                    >
                      {/* Artistic Animated SVG Biometric Arc Gauge */}
                      <div className="md:col-span-5 flex items-center justify-center">
                        <div className="relative h-44 w-44 flex items-center justify-center">
                          <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
                            <circle
                              cx="80"
                              cy="80"
                              r="64"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="12"
                              className="text-muted/40"
                            />
                            <motion.circle
                              cx="80"
                              cy="80"
                              r="64"
                              fill="none"
                              stroke={demoBmiStatus.color}
                              strokeWidth="12"
                              strokeLinecap="round"
                              strokeDasharray={2 * Math.PI * 64}
                              animate={{
                                strokeDashoffset: 2 * Math.PI * 64 * (1 - demoBmiPercent),
                              }}
                              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                            />
                          </svg>
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                              Live BMI
                            </span>
                            <motion.span
                              key={demoBmi}
                              initial={{ scale: 0.85, opacity: 0.5 }}
                              animate={{ scale: 1, opacity: 1 }}
                              className={`text-3xl font-black ${demoBmiStatus.textClass}`}
                            >
                              {demoBmi}
                            </motion.span>
                            <span className="text-[11px] font-semibold text-muted-foreground">
                              {demoBmiStatus.label}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Weight Slider & Readouts */}
                      <div className="md:col-span-7 space-y-4">
                        <div>
                          <div className="flex items-center justify-between text-xs font-bold mb-2">
                            <span className="text-muted-foreground uppercase tracking-wider">
                              Slide Weight (at 170 cm)
                            </span>
                            <span className={`text-sm font-black ${demoBmiStatus.textClass}`}>
                              {previewBmiWeight} kg
                            </span>
                          </div>
                          <input
                            type="range"
                            min={45}
                            max={110}
                            value={previewBmiWeight}
                            onChange={(e) => setPreviewBmiWeight(Number(e.target.value))}
                            aria-label="Preview weight in kilograms"
                            className="w-full accent-emerald-500 cursor-pointer"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-2xl border border-white/30 dark:border-white/10 bg-background/60 p-3">
                            <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                              WHO Healthy Range
                            </span>
                            <span className="text-sm font-black text-foreground">
                              18.5 – 24.9 kg/m²
                            </span>
                          </div>
                          <div className="rounded-2xl border border-white/30 dark:border-white/10 bg-background/60 p-3">
                            <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                              Full Tool Adds
                            </span>
                            <span className="text-sm font-black text-emerald-500">
                              BRI + GLP-1 Check
                            </span>
                          </div>
                        </div>

                        <Link
                          to="/bmi-calculator"
                          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          Open Full Smart BMI &amp; Body Roundness Index Calculator <ArrowRight size={14} />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* Infinite Kinetic Glass Science Ribbon */}
          <div className="border-b bg-card/40 backdrop-blur-md py-3.5 overflow-hidden select-none">
            <div className="glass-marquee-track gap-4">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-xs font-semibold text-foreground/85 whitespace-nowrap"
                >
                  <Sparkles size={12} className="text-primary shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Featured Holographic Glass Calculators Showcase */}
          <section className="relative py-16 md:py-24">
            <div className="container mx-auto px-4 max-w-5xl space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55 }}
                className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-5"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                    <Sparkles size={13} /> Interactive Clinical Suite
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mt-1">
                    Featured Health Calculators
                  </h2>
                </div>
                <Link
                  to="/health-tools"
                  className="text-sm font-semibold text-primary hover:underline flex items-center gap-1"
                >
                  View Health Tools Directory <ArrowRight size={14} />
                </Link>
              </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  {calculators.map((tool, index) => (
                    <HolographicGlassCard key={tool.id} tool={tool} index={index} />
                  ))}
                </div>
              </div>
          </section>

          {/* Interactive 60-Second Zen Biometric Breathing Orb */}
          <ZenBreathingOrb />

          {/* Frosted Glass Trust & Precision Architecture */}
          <section className="relative py-16 md:py-24 bg-muted/20 border-y overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
            />

            <div className="relative z-10 container mx-auto px-4 max-w-5xl space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                className="text-center max-w-2xl mx-auto space-y-2"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center justify-center gap-1.5">
                  <Sliders size={13} /> Precision Architecture
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">
                  Built for Clinical Accuracy &amp; Complete Privacy
                </h2>
                <p className="text-sm text-muted-foreground">
                  Every biometric formula is transparent, peer-reviewed, and computed locally on your device.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    icon: BookOpen,
                    color: 'bg-primary/15 text-primary',
                    title: 'Evidence-Based Formulas',
                    desc: 'All biometric and cycle calculations follow published clinical guidelines from the WHO, CDC, ACOG, NHS, and peer-reviewed medical literature.',
                  },
                  {
                    icon: Lock,
                    color: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
                    title: 'Zero-Server Privacy',
                    desc: 'Your cycle dates, height, weight, and waist inputs are processed locally in your browser—never stored on external servers or sold.',
                  },
                  {
                    icon: ShieldCheck,
                    color: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
                    title: 'Editorial Transparency',
                    desc: null,
                  },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 26 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.55, delay: i * 0.12 }}
                      whileHover={{ y: -6, scale: 1.015 }}
                      className="p-6 rounded-3xl glass-panel glass-shimmer space-y-3 transition-shadow hover:shadow-xl"
                    >
                      <div className={`p-3 rounded-2xl w-fit ${item.color}`}>
                        <Icon size={20} />
                      </div>
                      <h3 className="font-bold text-lg text-foreground">{item.title}</h3>
                      {item.desc ? (
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                      ) : (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Review our{' '}
                          <Link to="/about" className="text-primary hover:underline font-medium">
                            About Us
                          </Link>
                          ,{' '}
                          <Link to="/disclaimer" className="text-primary hover:underline font-medium">
                            Medical Disclaimer
                          </Link>
                          ,{' '}
                          <Link to="/privacy-policy" className="text-primary hover:underline font-medium">
                            Privacy Policy
                          </Link>
                          , or{' '}
                          <Link to="/contact" className="text-primary hover:underline font-medium">
                            Contact Us
                          </Link>
                          .
                        </p>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Interactive Frosted Glass SEO FAQ Section */}
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 max-w-3xl space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5 }}
                className="text-center space-y-2"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center justify-center gap-1.5">
                  <Activity size={13} /> Clinical FAQ
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">
                  Frequently Asked Questions
                </h2>
              </motion.div>

              <div className="space-y-3">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <motion.div
                      key={faq.q}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.07 }}
                      className="rounded-2xl glass-panel overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-sm sm:text-base text-foreground hover:bg-primary/5 transition-colors"
                      >
                        <span>{faq.q}</span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="shrink-0 text-muted-foreground"
                        >
                          <ChevronDown size={18} />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-4">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Newsletter Section */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="pb-16 md:pb-24"
          >
            <div className="container mx-auto px-4 max-w-3xl">
              <NewsletterSubscription source="homepage" />
            </div>
          </motion.section>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default HomePage;
