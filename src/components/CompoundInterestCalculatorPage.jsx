import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig, AnimatePresence } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import SEOHead from './SEOHead.jsx';
import RelatedCalculators from './RelatedCalculators.jsx';
import {
  TrendingUp,
  DollarSign,
  Sparkles,
  Trophy,
  Calendar,
  Percent,
  Sliders,
  ChevronDown,
  Copy,
  Check,
  ShieldCheck,
  ArrowRight,
  Info,
  Layers,
  Clock,
  Table as TableIcon,
} from 'lucide-react';

const CURRENCIES = [
  { code: 'USD', symbol: '$', label: 'USD ($)' },
  { code: 'EUR', symbol: '€', label: 'EUR (€)' },
  { code: 'GBP', symbol: '£', label: 'GBP (£)' },
  { code: 'INR', symbol: '₹', label: 'INR (₹)' },
  { code: 'LKR', symbol: 'Rs ', label: 'LKR (Rs)' },
];

const FREQUENCIES = [
  { id: 'monthly', label: 'Monthly (12/yr)', n: 12 },
  { id: 'daily', label: 'Daily (365/yr)', n: 365 },
  { id: 'quarterly', label: 'Quarterly (4/yr)', n: 4 },
  { id: 'annually', label: 'Annually (1/yr)', n: 1 },
];

const PRESETS = [
  { label: 'Starter SIP', initial: 2000, monthly: 250, rate: 8, years: 20 },
  { label: 'Road to $1M', initial: 10000, monthly: 850, rate: 9, years: 25 },
  { label: 'Aggressive Growth', initial: 25000, monthly: 1500, rate: 10, years: 20 },
  { label: 'Lump Sum Only', initial: 50000, monthly: 0, rate: 8.5, years: 25 },
];

function formatMoney(value, symbol) {
  if (!Number.isFinite(value)) return `${symbol}0`;
  const rounded = Math.round(value);
  return `${symbol}${rounded.toLocaleString('en-US')}`;
}

function formatCompact(value, symbol) {
  if (value >= 1_000_000_000) return `${symbol}${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `${symbol}${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${symbol}${(value / 1_000).toFixed(0)}k`;
  return `${symbol}${Math.round(value)}`;
}

export default function CompoundInterestCalculatorPage() {
  const [currencyCode, setCurrencyCode] = useState('USD');
  const [initialAmount, setInitialAmount] = useState(10000);
  const [monthlyDeposit, setMonthlyDeposit] = useState(850);
  const [annualRate, setAnnualRate] = useState(9);
  const [years, setYears] = useState(25);
  const [frequency, setFrequency] = useState('monthly');
  const [adjustInflation, setAdjustInflation] = useState(false);
  const [inflationRate, setInflationRate] = useState(3);
  const [showFullTable, setShowFullTable] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const currency = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];
  const freqObj = FREQUENCIES.find((f) => f.id === frequency) || FREQUENCIES[0];

  const results = useMemo(() => {
    const P = Math.max(0, Number(initialAmount) || 0);
    const PMT = Math.max(0, Number(monthlyDeposit) || 0);
    const r = Math.max(0, Number(annualRate) || 0) / 100;
    const n = freqObj.n;
    const totalYears = Math.max(1, Math.min(50, Number(years) || 1));
    const inf = adjustInflation ? Math.max(0, Number(inflationRate) || 0) / 100 : 0;

    // Effective monthly rate from nominal annual rate compounded n times per year
    const effectiveAnnualRate = r > 0 ? Math.pow(1 + r / n, n) - 1 : 0;
    const monthlyRate = effectiveAnnualRate > 0 ? Math.pow(1 + effectiveAnnualRate, 1 / 12) - 1 : 0;

    const schedule = [];
    let balance = P;
    let totalContributed = P;
    let millionYear = P >= 1_000_000 ? 0 : null;

    schedule.push({
      year: 0,
      calendarYear: new Date().getFullYear(),
      balance: Math.round(balance),
      contributions: Math.round(totalContributed),
      interest: 0,
      realBalance: Math.round(balance),
    });

    for (let y = 1; y <= totalYears; y++) {
      for (let m = 1; m <= 12; m++) {
        balance = balance * (1 + monthlyRate) + PMT;
        totalContributed += PMT;
        if (millionYear === null && balance >= 1_000_000) {
          millionYear = +(y - 1 + m / 12).toFixed(1);
        }
      }
      const realBal = inf > 0 ? balance / Math.pow(1 + inf, y) : balance;
      schedule.push({
        year: y,
        calendarYear: new Date().getFullYear() + y,
        balance: Math.round(balance),
        contributions: Math.round(totalContributed),
        interest: Math.round(Math.max(0, balance - totalContributed)),
        realBalance: Math.round(realBal),
      });
    }

    // Also project up to 60 years to see when user hits 1M if not yet hit within selected horizon
    let projectedMillionYears = millionYear;
    if (projectedMillionYears === null && (P > 0 || PMT > 0)) {
      let tempBal = balance;
      for (let y = totalYears + 1; y <= 65; y++) {
        for (let m = 1; m <= 12; m++) {
          tempBal = tempBal * (1 + monthlyRate) + PMT;
          if (tempBal >= 1_000_000) {
            projectedMillionYears = +(y - 1 + m / 12).toFixed(1);
            break;
          }
        }
        if (projectedMillionYears !== null) break;
      }
    }

    const finalEntry = schedule[schedule.length - 1];
    const interestShare =
      finalEntry.balance > 0 ? Math.round((finalEntry.interest / finalEntry.balance) * 100) : 0;
    const growthMultiplier =
      finalEntry.contributions > 0
        ? (finalEntry.balance / finalEntry.contributions).toFixed(2)
        : '1.00';
    const ruleOf72Years = annualRate > 0 ? (72 / annualRate).toFixed(1) : '∞';

    return {
      schedule,
      finalBalance: finalEntry.balance,
      finalRealBalance: finalEntry.realBalance,
      totalContributions: finalEntry.contributions,
      totalInterest: finalEntry.interest,
      interestShare,
      growthMultiplier,
      ruleOf72Years,
      millionYear,
      projectedMillionYears,
    };
  }, [initialAmount, monthlyDeposit, annualRate, years, freqObj.n, adjustInflation, inflationRate]);

  const handleCopySummary = () => {
    const summary = `Compound Interest Forecast (${years} Years @ ${annualRate}% APY):
• Initial Deposit: ${formatMoney(initialAmount, currency.symbol)}
• Monthly SIP: ${formatMoney(monthlyDeposit, currency.symbol)}
• Future Wealth: ${formatMoney(results.finalBalance, currency.symbol)}
• Total Contributions: ${formatMoney(results.totalContributions, currency.symbol)}
• Compound Interest Earned: ${formatMoney(results.totalInterest, currency.symbol)} (${results.interestShare}% of total)
Calculated via: https://sciencenewshub.click/compound-interest-calculator`;

    navigator.clipboard?.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const faqs = [
    {
      q: 'How is compound interest calculated with monthly deposits (SIP)?',
      a: 'We combine the compound growth of your initial principal P(1 + r/n)^(nt) with the future value of a recurring monthly annuity (SIP). Each monthly contribution compounds for every remaining month until the end of your investment horizon.',
    },
    {
      q: 'What is a realistic annual return rate to enter?',
      a: 'Historically, the U.S. S&P 500 index has averaged roughly 9%–10% nominal annual returns over multi-decade periods (~6.5%–7% after adjusting for 3% inflation). High-yield savings accounts typically return 3.5%–5%, while balanced 60/40 portfolios average 6%–8%.',
    },
    {
      q: 'What is the Rule of 72 in compound investing?',
      a: 'The Rule of 72 is a quick mental math formula to estimate how many years it takes for an investment to double: divide 72 by your annual interest rate. For example, at a 9% annual return, your money doubles approximately every 8 years (72 ÷ 9 = 8).',
    },
    {
      q: 'Does daily compounding earn much more than monthly compounding?',
      a: 'Daily compounding earns slightly more than monthly or annual compounding because interest is credited more frequently. On $100,000 at 8% over 20 years, daily compounding produces roughly $495,200 compared to $492,680 with monthly compounding—a modest ~0.5% edge.',
    },
    {
      q: 'Why should I toggle Inflation Adjustment on?',
      a: 'Inflation reduces the purchasing power of money over time. At 3% average annual inflation, $1,000,000 in 25 years buys roughly what $477,600 buys today. Toggling inflation adjustment shows your real purchasing power in today’s money.',
    },
  ];

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Compound Interest & Wealth Growth Calculator (SIP & Millionaire Planner)',
        url: 'https://sciencenewshub.click/compound-interest-calculator',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description:
          'Free interactive Compound Interest, SIP, and Wealth Growth Calculator with glowing Recharts growth curves, inflation adjustment, Rule of 72, and When You Hit $1M milestone tracker.',
      },
      {
        '@type': 'Article',
        headline:
          'Compound Interest & Wealth Growth Guide: Formula, Rule of 72, SIP vs Lump Sum & Road to $1 Million',
        description:
          'Complete evidence-based guide to compound interest, monthly SIP investing, the Rule of 72, inflation-adjusted purchasing power, and realistic timelines to build $1,000,000.',
        author: {
          '@type': 'Person',
          name: 'Dulaksha Sandeepa',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Daily Science News',
          url: 'https://sciencenewshub.click',
        },
        mainEntityOfPage: 'https://sciencenewshub.click/compound-interest-calculator',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sciencenewshub.click/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Tools Directory',
            item: 'https://sciencenewshub.click/health-tools',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Compound Interest Calculator',
            item: 'https://sciencenewshub.click/compound-interest-calculator',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  const displayedRows = showFullTable ? results.schedule : results.schedule.slice(0, 11);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-clip">
        <SEOHead
          title="Compound Interest & Wealth Growth Calculator (SIP & $1M Milestone)"
          description="Free futuristic Compound Interest, SIP, and Investment Growth Calculator. Visualize glowing wealth curves, adjust for inflation, calculate your Rule of 72 doubling time, and see when you hit $1M."
          keywords="compound interest calculator, sip calculator, millionaire calculator, investment growth calculator, compound interest formula, rule of 72 calculator, monthly investment calculator, wealth growth calculator"
          canonicalUrl="https://sciencenewshub.click/compound-interest-calculator"
          ogType="website"
          schema={pageSchema}
        />

        <Header />

        <main className="flex-1">
          {/* Futuristic Hero & Calculator Section */}
          <section className="relative py-10 md:py-16 border-b overflow-hidden">
            {/* Ambient Aurora Orbs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl aurora-blob-1"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl aurora-blob-2"
            />

            <div className="relative z-10 container mx-auto px-4 max-w-6xl space-y-8">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                <span>/</span>
                <Link to="/health-tools" className="hover:text-primary transition-colors">Tools Directory</Link>
                <span>/</span>
                <span className="text-foreground font-semibold">Compound Interest Calculator</span>
              </nav>

              {/* SEO H1 Header */}
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  <TrendingUp size={14} /> Interactive SIP &amp; Wealth Projection Engine
                </div>

                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-tight">
                  Compound Interest &amp;{' '}
                  <span className="bg-gradient-to-r from-amber-500 via-emerald-500 to-sky-500 bg-clip-text text-transparent">
                    Wealth Growth Calculator
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Simulate exponential portfolio growth with monthly SIP deposits, customizable compounding frequencies, inflation-adjusted purchasing power, and your exact{' '}
                  <strong className="text-foreground font-semibold">When You Hit {currency.symbol}1,000,000</strong> milestone.
                </p>
              </div>

              {/* Quick Preset Pills + Currency Selector */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground mr-1">
                    Presets:
                  </span>
                  {PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setInitialAmount(p.initial);
                        setMonthlyDeposit(p.monthly);
                        setAnnualRate(p.rate);
                        setYears(p.years);
                      }}
                      className="px-3.5 py-1.5 rounded-full glass-pill text-xs font-bold text-foreground hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-400 transition-all cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 p-1 rounded-2xl glass-pill">
                  {CURRENCIES.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setCurrencyCode(c.code)}
                      className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        currencyCode === c.code
                          ? 'bg-primary text-primary-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {c.code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Interactive Calculator Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Frosted Glass Controls */}
                <div className="lg:col-span-5 rounded-[28px] glass-panel p-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-border/60 pb-3">
                    <h2 className="text-base font-extrabold flex items-center gap-2 text-foreground">
                      <Sliders size={16} className="text-amber-500" /> Investment Parameters
                    </h2>
                    <span className="text-[11px] font-semibold text-muted-foreground">Live Updates</span>
                  </div>

                  {/* Initial Investment */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="initial-input" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Initial Investment
                      </label>
                      <div className="flex items-center gap-1 bg-background/80 border rounded-xl px-2.5 py-1">
                        <span className="text-xs font-bold text-muted-foreground">{currency.symbol}</span>
                        <input
                          id="initial-input"
                          type="number"
                          min={0}
                          max={5000000}
                          step={500}
                          value={initialAmount}
                          onChange={(e) => setInitialAmount(Math.max(0, Number(e.target.value)))}
                          className="w-24 bg-transparent text-right text-sm font-black text-foreground focus:outline-none"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={200000}
                      step={1000}
                      value={Math.min(200000, initialAmount)}
                      onChange={(e) => setInitialAmount(Number(e.target.value))}
                      aria-label="Initial investment slider"
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  {/* Monthly Contribution (SIP) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="monthly-input" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Monthly Deposit (SIP)
                      </label>
                      <div className="flex items-center gap-1 bg-background/80 border rounded-xl px-2.5 py-1">
                        <span className="text-xs font-bold text-muted-foreground">{currency.symbol}</span>
                        <input
                          id="monthly-input"
                          type="number"
                          min={0}
                          max={250000}
                          step={50}
                          value={monthlyDeposit}
                          onChange={(e) => setMonthlyDeposit(Math.max(0, Number(e.target.value)))}
                          className="w-24 bg-transparent text-right text-sm font-black text-foreground focus:outline-none"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={5000}
                      step={50}
                      value={Math.min(5000, monthlyDeposit)}
                      onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
                      aria-label="Monthly deposit slider"
                      className="w-full accent-emerald-500 cursor-pointer"
                    />
                  </div>

                  {/* Annual Return Rate */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="rate-input" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Expected Annual Return
                      </label>
                      <div className="flex items-center gap-1 bg-background/80 border rounded-xl px-2.5 py-1">
                        <input
                          id="rate-input"
                          type="number"
                          min={0}
                          max={30}
                          step={0.5}
                          value={annualRate}
                          onChange={(e) => setAnnualRate(Math.max(0, Math.min(35, Number(e.target.value))))}
                          className="w-16 bg-transparent text-right text-sm font-black text-emerald-500 focus:outline-none"
                        />
                        <span className="text-xs font-bold text-muted-foreground">%</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={18}
                      step={0.5}
                      value={Math.min(18, annualRate)}
                      onChange={(e) => setAnnualRate(Number(e.target.value))}
                      aria-label="Expected annual return rate slider"
                      className="w-full accent-sky-500 cursor-pointer"
                    />
                  </div>

                  {/* Investment Horizon */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="years-input" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Time Horizon
                      </label>
                      <span className="text-sm font-black text-foreground bg-background/80 border rounded-xl px-3 py-1">
                        {years} Years
                      </span>
                    </div>
                    <input
                      id="years-input"
                      type="range"
                      min={1}
                      max={50}
                      step={1}
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                      aria-label="Investment years slider"
                      className="w-full accent-indigo-500 cursor-pointer"
                    />
                  </div>

                  {/* Compounding Frequency */}
                  <div className="space-y-2">
                    <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Compounding Frequency
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {FREQUENCIES.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFrequency(f.id)}
                          className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            frequency === f.id
                              ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                              : 'bg-background/60 text-muted-foreground hover:text-foreground border-border/70'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Inflation Adjustment Toggle */}
                  <div className="pt-3 border-t border-border/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-foreground block">
                          Adjust for Inflation (Real Value)
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          Show future wealth in today&apos;s purchasing power
                        </span>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={adjustInflation}
                        onClick={() => setAdjustInflation((v) => !v)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                          adjustInflation ? 'bg-emerald-500' : 'bg-muted'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            adjustInflation ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    {adjustInflation && (
                      <div className="flex items-center justify-between gap-3 bg-background/60 rounded-xl px-3 py-2 border">
                        <span className="text-xs font-semibold text-muted-foreground">Annual Inflation Rate</span>
                        <div className="flex items-center gap-2">
                          <input
                            type="range"
                            min={1}
                            max={10}
                            step={0.5}
                            value={inflationRate}
                            onChange={(e) => setInflationRate(Number(e.target.value))}
                            className="w-24 accent-rose-500 cursor-pointer"
                          />
                          <span className="text-xs font-black text-rose-500 w-9 text-right">{inflationRate}%</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Live Results, $1M Milestone Badge & Glowing Recharts Curve */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Top KPI Hero Panel */}
                  <div className="rounded-[28px] glass-panel p-6 space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Projected Future Wealth ({years} Years)
                        </span>
                        <motion.div
                          key={results.finalBalance}
                          initial={{ scale: 0.96, opacity: 0.7 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.2 }}
                          className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-amber-500 via-emerald-500 to-sky-500 bg-clip-text text-transparent mt-1"
                        >
                          {formatMoney(results.finalBalance, currency.symbol)}
                        </motion.div>
                        {adjustInflation && (
                          <p className="text-xs font-semibold text-muted-foreground mt-1">
                            Inflation-Adjusted Purchasing Power:{' '}
                            <span className="text-foreground font-extrabold">
                              {formatMoney(results.finalRealBalance, currency.symbol)}
                            </span>{' '}
                            (at {inflationRate}%/yr)
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass-pill text-xs font-bold text-foreground hover:text-primary transition-colors self-start cursor-pointer"
                      >
                        {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                        {copied ? 'Copied!' : 'Copy Result'}
                      </button>
                    </div>

                    {/* "When You Hit $1M" Milestone Badge */}
                    <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-sky-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-500 shrink-0">
                          <Trophy size={20} />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
                            When You Hit {currency.symbol}1,000,000 Milestone
                          </span>
                          {results.millionYear !== null ? (
                            <p className="text-sm sm:text-base font-black text-foreground">
                              Reached in Year {results.millionYear} ({Math.round(new Date().getFullYear() + results.millionYear)})!
                            </p>
                          ) : results.projectedMillionYears !== null ? (
                            <p className="text-sm font-bold text-foreground">
                              At this pace, you cross {currency.symbol}1M in{' '}
                              <span className="text-amber-600 dark:text-amber-400 font-black">
                                {results.projectedMillionYears} years
                              </span>
                            </p>
                          ) : (
                            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                              Increase your monthly SIP or return rate to unlock the {currency.symbol}1M timeline.
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full bg-background/70 border self-start sm:self-center">
                        <Clock size={13} className="text-sky-500" />
                        Rule of 72: Doubles every <span className="text-sky-500">{results.ruleOf72Years} yrs</span>
                      </div>
                    </div>

                    {/* 3 Breakdown Stat Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-2xl border bg-background/60 p-3.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                          Total Contributions
                        </span>
                        <span className="text-lg font-black text-sky-500">
                          {formatMoney(results.totalContributions, currency.symbol)}
                        </span>
                      </div>
                      <div className="rounded-2xl border bg-background/60 p-3.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                          Compound Interest Earned
                        </span>
                        <span className="text-lg font-black text-emerald-500">
                          {formatMoney(results.totalInterest, currency.symbol)}
                        </span>
                      </div>
                      <div className="rounded-2xl border bg-background/60 p-3.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                          Wealth Multiplier
                        </span>
                        <span className="text-lg font-black text-amber-500">
                          {results.growthMultiplier}x ({results.interestShare}% Profit)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Glowing Recharts Area Growth Curve */}
                  <div className="rounded-[28px] glass-panel p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-base font-extrabold text-foreground flex items-center gap-2">
                          <Sparkles size={16} className="text-emerald-500" /> Exponential Wealth Growth Curve
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          Hover over any year to compare total portfolio value vs. your out-of-pocket deposits
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-bold">
                        <span className="flex items-center gap-1.5 text-emerald-500">
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Total Wealth
                        </span>
                        <span className="flex items-center gap-1.5 text-sky-500">
                          <span className="h-2.5 w-2.5 rounded-full bg-sky-500" /> Contributions
                        </span>
                      </div>
                    </div>

                    <div className="h-72 sm:h-80 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={results.schedule} margin={{ top: 10, right: 12, left: 4, bottom: 0 }}>
                          <defs>
                            <linearGradient id="wealthGlow" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.45} />
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                            </linearGradient>
                            <linearGradient id="contribGlow" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4} />
                              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.04} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.1} />
                          <XAxis
                            dataKey="year"
                            tickFormatter={(v) => `Yr ${v}`}
                            tick={{ fontSize: 11, fill: 'currentColor', opacity: 0.7 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tickFormatter={(v) => formatCompact(v, currency.symbol)}
                            tick={{ fontSize: 11, fill: 'currentColor', opacity: 0.7 }}
                            axisLine={false}
                            tickLine={false}
                            width={68}
                          />
                          <Tooltip
                            content={({ active, payload, label }) => {
                              if (!active || !payload || !payload.length) return null;
                              const row = payload[0].payload;
                              return (
                                <div className="rounded-2xl glass-panel p-3.5 text-xs space-y-1.5 shadow-xl">
                                  <div className="font-extrabold text-foreground border-b border-border/60 pb-1">
                                    Year {label} ({row.calendarYear})
                                  </div>
                                  <div className="flex items-center justify-between gap-4">
                                    <span className="text-emerald-500 font-semibold">Total Wealth:</span>
                                    <span className="font-black text-foreground">
                                      {formatMoney(row.balance, currency.symbol)}
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between gap-4">
                                    <span className="text-sky-500 font-semibold">Contributions:</span>
                                    <span className="font-bold text-foreground">
                                      {formatMoney(row.contributions, currency.symbol)}
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between gap-4">
                                    <span className="text-amber-500 font-semibold">Interest Earned:</span>
                                    <span className="font-bold text-foreground">
                                      {formatMoney(row.interest, currency.symbol)}
                                    </span>
                                  </div>
                                </div>
                              );
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="balance"
                            stroke="#10b981"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#wealthGlow)"
                          />
                          <Area
                            type="monotone"
                            dataKey="contributions"
                            stroke="#0ea5e9"
                            strokeWidth={2.5}
                            fillOpacity={1}
                            fill="url(#contribGlow)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>

              {/* Year-by-Year Growth Breakdown Table */}
              <div className="rounded-[28px] glass-panel p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-extrabold text-foreground flex items-center gap-2">
                    <TableIcon size={18} className="text-primary" /> Year-by-Year Compounding Schedule
                  </h2>
                  {results.schedule.length > 11 && (
                    <button
                      type="button"
                      onClick={() => setShowFullTable((v) => !v)}
                      className="text-xs font-bold text-primary hover:underline cursor-pointer"
                    >
                      {showFullTable ? 'Show First 10 Years' : `Show All ${years} Years`}
                    </button>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border/70 text-muted-foreground uppercase text-[11px]">
                        <th className="py-3 pr-4">Year</th>
                        <th className="py-3 px-4">Total Deposits</th>
                        <th className="py-3 px-4">Compound Interest</th>
                        <th className="py-3 px-4">Ending Balance</th>
                        {adjustInflation && <th className="py-3 pl-4">Real Purchasing Power</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      {displayedRows.map((row) => (
                        <tr key={row.year} className="hover:bg-primary/5 transition-colors">
                          <td className="py-2.5 pr-4 font-bold text-foreground">
                            Year {row.year}{' '}
                            <span className="text-muted-foreground font-normal">({row.calendarYear})</span>
                          </td>
                          <td className="py-2.5 px-4 text-sky-600 dark:text-sky-400 font-semibold">
                            {formatMoney(row.contributions, currency.symbol)}
                          </td>
                          <td className="py-2.5 px-4 text-emerald-600 dark:text-emerald-400 font-semibold">
                            +{formatMoney(row.interest, currency.symbol)}
                          </td>
                          <td className="py-2.5 px-4 font-black text-foreground">
                            {formatMoney(row.balance, currency.symbol)}
                          </td>
                          {adjustInflation && (
                            <td className="py-2.5 pl-4 text-amber-600 dark:text-amber-400 font-semibold">
                              {formatMoney(row.realBalance, currency.symbol)}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              COMPREHENSIVE LONG-FORM SEO ARTICLE (Structured H2, H3, HR Lines & Tables)
             ===================================================================== */}
          <article className="py-14 md:py-20 bg-background">
            <div className="container mx-auto px-4 max-w-4xl space-y-10 leading-relaxed text-muted-foreground">
              {/* Article Intro Header */}
              <header className="space-y-3 border-b pb-8">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck size={14} /> Complete Wealth &amp; Investing Guide
                </span>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-foreground">
                  The Complete Guide to Compound Interest, SIP Investing &amp; Building Long-Term Wealth
                </h2>
                <p className="text-sm sm:text-base">
                  Whether you are planning for retirement, investing monthly through a Systematic Investment Plan (SIP), or mapping your path to your first million dollars, understanding how compound interest accelerates wealth is the single most valuable financial skill you can master.
                </p>
              </header>

              {/* Section 1 */}
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  1. What Is Compound Interest and How Does It Create Exponential Wealth?
                </h2>
                <p>
                  <strong className="text-foreground">Compound interest</strong> is the mathematical process where your investment earns returns not only on your original deposit (the <em>principal</em>), but also on all the interest and gains accumulated in previous periods. Unlike linear simple interest, compound interest produces a steep upward curve—often called the <strong className="text-foreground">snowball effect</strong>—where your money eventually generates more income each year than your own monthly contributions.
                </p>

                <h3 className="text-xl font-bold text-foreground pt-2">
                  The Standard Compound Interest Formula (Lump Sum + Monthly SIP)
                </h3>
                <p>
                  Our calculator combines two core financial equations to deliver exact projections for both your initial lump sum and your recurring monthly contributions:
                </p>
                <div className="rounded-2xl border bg-card p-5 font-mono text-xs sm:text-sm text-foreground space-y-2 overflow-x-auto">
                  <p>
                    <strong>Lump Sum Growth:</strong> A = P × (1 + r / n)<sup>n × t</sup>
                  </p>
                  <p>
                    <strong>Monthly SIP Future Value:</strong> FV = PMT × [((1 + i)<sup>m</sup> − 1) / i]
                  </p>
                  <p className="text-xs text-muted-foreground font-sans pt-1">
                    Where <strong>P</strong> = initial principal, <strong>r</strong> = annual interest rate (decimal), <strong>n</strong> = compounding periods per year, <strong>t</strong> = years invested, <strong>PMT</strong> = monthly contribution, <strong>i</strong> = effective monthly return rate, and <strong>m</strong> = total months.
                  </p>
                </div>

                <h3 className="text-xl font-bold text-foreground pt-2">
                  Simple Interest vs. Compound Interest: A 30-Year Comparison
                </h3>
                <p>
                  To see why compounding transforms long-term portfolios, compare a one-time <strong className="text-foreground">$10,000</strong> investment earning <strong className="text-foreground">9% annually</strong> under simple interest versus monthly compounding:
                </p>
                <div className="overflow-x-auto rounded-2xl border bg-card">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b bg-muted/40 text-foreground">
                        <th className="p-3.5 font-bold">Time Horizon</th>
                        <th className="p-3.5 font-bold">Simple Interest (9%)</th>
                        <th className="p-3.5 font-bold">Compound Interest (9% Monthly)</th>
                        <th className="p-3.5 font-bold">Extra Wealth from Compounding</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground">10 Years</td>
                        <td className="p-3.5">$19,000</td>
                        <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">$24,514</td>
                        <td className="p-3.5 font-semibold">+$5,514</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground">20 Years</td>
                        <td className="p-3.5">$28,000</td>
                        <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">$60,092</td>
                        <td className="p-3.5 font-semibold">+$32,092</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground">30 Years</td>
                        <td className="p-3.5">$37,000</td>
                        <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">$147,306</td>
                        <td className="p-3.5 font-semibold">+$110,306</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <hr className="border-border" />

              {/* Section 2 */}
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  2. The Rule of 72: How Fast Does Your Money Double?
                </h2>
                <p>
                  Investors use the <strong className="text-foreground">Rule of 72</strong> as a fast mental shortcut to determine how many years it takes for an investment to double at a fixed annual rate of return. Simply divide <strong className="text-foreground">72</strong> by your expected percentage return.
                </p>

                <h3 className="text-xl font-bold text-foreground pt-2">
                  Wealth Doubling Benchmark Table by Annual Return Rate
                </h3>
                <div className="overflow-x-auto rounded-2xl border bg-card">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b bg-muted/40 text-foreground">
                        <th className="p-3.5 font-bold">Annual Return (APY)</th>
                        <th className="p-3.5 font-bold">Typical Asset Class</th>
                        <th className="p-3.5 font-bold">Years to Double (Rule of 72)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">4%</td>
                        <td className="p-3.5">High-Yield Savings / Treasury Bills</td>
                        <td className="p-3.5 font-semibold">18.0 Years</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">6%</td>
                        <td className="p-3.5">Conservative Bond &amp; Dividend Portfolio</td>
                        <td className="p-3.5 font-semibold">12.0 Years</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">8%</td>
                        <td className="p-3.5">Balanced Global Equity Index Funds</td>
                        <td className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">9.0 Years</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">10%</td>
                        <td className="p-3.5">Historical S&amp;P 500 Nominal Average</td>
                        <td className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">7.2 Years</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">12%</td>
                        <td className="p-3.5">High-Growth Equity / Tech-Weighted SIP</td>
                        <td className="p-3.5 font-semibold text-amber-600 dark:text-amber-400">6.0 Years</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <hr className="border-border" />

              {/* Section 3 */}
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  3. Monthly SIP Investing vs. Lump Sum: Why Time Beats Timing
                </h2>
                <p>
                  A <strong className="text-foreground">Systematic Investment Plan (SIP)</strong>—also known as Dollar-Cost Averaging—means investing a fixed dollar amount every single month regardless of whether markets are up or down.
                </p>

                <h3 className="text-xl font-bold text-foreground pt-2">
                  Why Dollar-Cost Averaging Protects Everyday Investors
                </h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong className="text-foreground">Automatic Dip Buying:</strong> When market prices drop, your fixed monthly deposit automatically buys more shares at a discount.
                  </li>
                  <li>
                    <strong className="text-foreground">Zero Emotional Guesswork:</strong> You eliminate the anxiety of trying to predict market tops or bottoms.
                  </li>
                  <li>
                    <strong className="text-foreground">Compounding Discipline:</strong> Automating monthly transfers turns wealth-building into a reliable habit.
                  </li>
                </ul>

                <h3 className="text-xl font-bold text-foreground pt-2">
                  The Cost of Waiting 10 Years: Starting at Age 25 vs. Age 35
                </h3>
                <p>
                  Suppose two investors both invest <strong className="text-foreground">$500 per month</strong> at an <strong className="text-foreground">8.5% annual return</strong> until age 65:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="rounded-2xl border bg-card p-5 space-y-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                      Early Starter (Age 25 → 65)
                    </span>
                    <p className="text-2xl font-black text-foreground">$1,829,000+</p>
                    <p className="text-xs text-muted-foreground">
                      Total contributed: $240,000 over 40 years. Compound interest creates over 86% of the final portfolio.
                    </p>
                  </div>
                  <div className="rounded-2xl border bg-card p-5 space-y-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-500">
                      Late Starter (Age 35 → 65)
                    </span>
                    <p className="text-2xl font-black text-foreground">$754,000+</p>
                    <p className="text-xs text-muted-foreground">
                      Total contributed: $180,000 over 30 years. Waiting just 10 years costs over $1.07 million in lost compounding!
                    </p>
                  </div>
                </div>
              </section>

              <hr className="border-border" />

              {/* Section 4 */}
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  4. Road to $1,000,000: How Much Should You Invest Monthly?
                </h2>
                <p>
                  Reaching millionaire status does not require a six-figure inheritance—it requires matching your monthly SIP contribution to your time horizon and a diversified return rate.
                </p>

                <h3 className="text-xl font-bold text-foreground pt-2">
                  Monthly SIP Needed to Reach $1,000,000 (Starting from $0 at 9% Annual Return)
                </h3>
                <div className="overflow-x-auto rounded-2xl border bg-card">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b bg-muted/40 text-foreground">
                        <th className="p-3.5 font-bold">Time Horizon</th>
                        <th className="p-3.5 font-bold">Monthly SIP Required</th>
                        <th className="p-3.5 font-bold">Total You Deposit</th>
                        <th className="p-3.5 font-bold">Free Compound Growth</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground">15 Years</td>
                        <td className="p-3.5 font-bold text-foreground">$2,643 / mo</td>
                        <td className="p-3.5">$475,740</td>
                        <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">$524,260</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground">20 Years</td>
                        <td className="p-3.5 font-bold text-foreground">$1,497 / mo</td>
                        <td className="p-3.5">$359,280</td>
                        <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">$640,720</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground">25 Years</td>
                        <td className="p-3.5 font-bold text-foreground">$892 / mo</td>
                        <td className="p-3.5">$267,600</td>
                        <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">$732,400</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground">30 Years</td>
                        <td className="p-3.5 font-bold text-foreground">$546 / mo</td>
                        <td className="p-3.5">$196,560</td>
                        <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">$803,440</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground">35 Years</td>
                        <td className="p-3.5 font-bold text-foreground">$340 / mo</td>
                        <td className="p-3.5">$142,800</td>
                        <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">$857,200</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <hr className="border-border" />

              {/* Section 5 */}
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  5. Protecting Your Returns: Inflation, Compounding Frequency &amp; Fees
                </h2>

                <h3 className="text-xl font-bold text-foreground pt-1">
                  Nominal Returns vs. Inflation-Adjusted Purchasing Power
                </h3>
                <p>
                  Always distinguish between your <strong className="text-foreground">nominal balance</strong> (the number printed on your account statement) and your <strong className="text-foreground">real balance</strong> (what that money actually buys after inflation). Use the <em>Adjust for Inflation</em> switch in our calculator above to see both numbers side by side so your retirement goals remain realistic.
                </p>

                <h3 className="text-xl font-bold text-foreground pt-1">
                  Beware of Silent Wealth Killers: Expense Ratios &amp; Management Fees
                </h3>
                <p>
                  Just as returns compound in your favor, annual investment fees compound <em>against</em> you. A 1% annual management fee might sound tiny, but over 30 years it can quietly erase <strong className="text-foreground">20% to 25%</strong> of your final retirement wealth compared to a low-cost 0.05% index fund.
                </p>
              </section>

              <hr className="border-border" />

              {/* Section 6: Interactive FAQ */}
              <section className="space-y-5">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  6. Frequently Asked Questions About Compound Interest
                </h2>

                <div className="space-y-3">
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.q} className="rounded-2xl border bg-card overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-sm sm:text-base text-foreground hover:bg-muted/40 transition-colors cursor-pointer"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            size={18}
                            className={`shrink-0 text-muted-foreground transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t pt-4">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Authoritative Financial References (E-E-A-T & GEO Citations) */}
              <section className="rounded-2xl border bg-card p-5 space-y-2">
                <h3 className="text-sm font-extrabold text-foreground uppercase tracking-wider">
                  Authoritative Financial References
                </h3>
                <ul className="text-xs text-muted-foreground space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>
                    <a href="https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                      U.S. Securities and Exchange Commission (Investor.gov)
                    </a>{' '}
                    — Official Compound Interest &amp; Long-Term Saving Methodology.
                  </li>
                  <li>
                    <a href="https://www.bls.gov/cpi/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                      U.S. Bureau of Labor Statistics (CPI)
                    </a>{' '}
                    — Historical Consumer Price Index Inflation Benchmarks.
                  </li>
                  <li>
                    <a href="https://www.cfainstitute.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                      CFA Institute
                    </a>{' '}
                    — Time Value of Money, Effective Annual Rate (EAR), and Dollar-Cost Averaging Principles.
                  </li>
                </ul>
              </section>

              {/* Financial Disclaimer Box */}
              <div className="rounded-2xl border bg-muted/30 p-5 flex items-start gap-3 text-xs text-muted-foreground">
                <Info size={18} className="text-primary shrink-0 mt-0.5" />
                <p>
                  <strong className="text-foreground">Financial &amp; Educational Disclaimer:</strong> This Compound Interest &amp; SIP Calculator provides mathematical projections for educational and informational planning only. Actual market returns fluctuate and are not guaranteed, and taxes or brokerage fees are not included. Read our full{' '}
                  <Link to="/disclaimer" className="text-primary font-semibold hover:underline">
                    Website Disclaimer
                  </Link>{' '}
                  or explore our other{' '}
                  <Link to="/health-tools" className="text-primary font-semibold hover:underline">
                    Interactive Calculators
                  </Link>
                  .
                </p>
              </div>
            </div>
          </article>
        </main>

        <RelatedCalculators current="compound" />

        <Footer />
      </div>
    </MotionConfig>
  );
}
