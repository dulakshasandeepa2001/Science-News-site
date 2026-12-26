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
  Landmark,
  Home,
  Car,
  User,
  Briefcase,
  GraduationCap,
  Coins,
  Sliders,
  Sparkles,
  PiggyBank,
  Clock,
  Copy,
  Check,
  ChevronDown,
  ShieldCheck,
  Info,
  Table as TableIcon,
  Zap,
} from 'lucide-react';

const CURRENCIES = [
  { code: 'USD', symbol: '$' },
  { code: 'INR', symbol: '₹' },
  { code: 'LKR', symbol: 'Rs ' },
  { code: 'MYR', symbol: 'RM ' },
  { code: 'EUR', symbol: '€' },
  { code: 'GBP', symbol: '£' },
];

const LOAN_MODES = [
  {
    id: 'home',
    label: 'Home Loan',
    icon: Home,
    amount: 250000,
    maxAmount: 1500000,
    step: 5000,
    rate: 7.5,
    years: 20,
    extra: 250,
    accent: 'text-sky-500',
    badge: 'Home Loan / Mortgage EMI',
  },
  {
    id: 'gold',
    label: 'Gold Loan',
    icon: Coins,
    amount: 15000,
    maxAmount: 250000,
    step: 500,
    rate: 9.5,
    years: 2,
    extra: 100,
    accent: 'text-amber-500',
    badge: 'Gold Loan EMI Mode',
  },
  {
    id: 'car',
    label: 'Car Loan',
    icon: Car,
    amount: 35000,
    maxAmount: 200000,
    step: 1000,
    rate: 7.2,
    years: 5,
    extra: 100,
    accent: 'text-indigo-500',
    badge: 'Auto / Car Loan EMI',
  },
  {
    id: 'personal',
    label: 'Personal',
    icon: User,
    amount: 20000,
    maxAmount: 150000,
    step: 500,
    rate: 11.5,
    years: 4,
    extra: 100,
    accent: 'text-rose-500',
    badge: 'Personal Loan EMI',
  },
  {
    id: 'business',
    label: 'Business',
    icon: Briefcase,
    amount: 100000,
    maxAmount: 1000000,
    step: 2500,
    rate: 10.5,
    years: 5,
    extra: 300,
    accent: 'text-emerald-500',
    badge: 'Business Loan EMI',
  },
  {
    id: 'education',
    label: 'Education',
    icon: GraduationCap,
    amount: 45000,
    maxAmount: 300000,
    step: 1000,
    rate: 8.0,
    years: 8,
    extra: 100,
    accent: 'text-purple-500',
    badge: 'Education Loan EMI',
  },
];

function formatMoney(value, symbol) {
  if (!Number.isFinite(value)) return `${symbol}0`;
  return `${symbol}${Math.round(value).toLocaleString('en-US')}`;
}

function formatCompact(value, symbol) {
  if (value >= 1_000_000) return `${symbol}${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `${symbol}${(value / 1_000).toFixed(0)}k`;
  return `${symbol}${Math.round(value)}`;
}

function formatMonthsToYrs(totalMonths) {
  const yrs = Math.floor(totalMonths / 12);
  const mos = totalMonths % 12;
  if (yrs === 0) return `${mos} mo`;
  if (mos === 0) return `${yrs} yr${yrs > 1 ? 's' : ''}`;
  return `${yrs} yr${yrs > 1 ? 's' : ''} ${mos} mo`;
}

export default function LoanEMICalculatorPage() {
  const [loanType, setLoanType] = useState('home');
  const [currencyCode, setCurrencyCode] = useState('USD');
  const [loanAmount, setLoanAmount] = useState(250000);
  const [annualRate, setAnnualRate] = useState(7.5);
  const [tenureYears, setTenureYears] = useState(20);
  const [extraMonthly, setExtraMonthly] = useState(250);
  const [lumpSumPrepay, setLumpSumPrepay] = useState(0);
  const [showFullTable, setShowFullTable] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const currency = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];
  const currentMode = LOAN_MODES.find((m) => m.id === loanType) || LOAN_MODES[0];

  const handleModeSwitch = (mode) => {
    setLoanType(mode.id);
    setLoanAmount(mode.amount);
    setAnnualRate(mode.rate);
    setTenureYears(mode.years);
    setExtraMonthly(mode.extra);
    setLumpSumPrepay(0);
  };

  const results = useMemo(() => {
    const P = Math.max(100, Number(loanAmount) || 0);
    const r = Math.max(0, Number(annualRate) || 0) / 100 / 12;
    const totalMonths = Math.max(1, Math.round((Number(tenureYears) || 1) * 12));
    const extra = Math.max(0, Number(extraMonthly) || 0);
    const lump = Math.max(0, Number(lumpSumPrepay) || 0);

    // Standard EMI formula: [P * r * (1+r)^n] / [(1+r)^n - 1]
    const emi =
      r > 0
        ? (P * r * Math.pow(1 + r, totalMonths)) / (Math.pow(1 + r, totalMonths) - 1)
        : P / totalMonths;

    // Simulate Standard schedule vs. Prepayment schedule month-by-month
    let stdBalance = P;
    let stdTotalInterest = 0;

    let prepayBalance = Math.max(0, P - lump);
    let prepayTotalInterest = 0;
    let prepayMonths = prepayBalance === 0 ? 0 : totalMonths;

    const currentYear = new Date().getFullYear();
    const chartData = [
      {
        year: 0,
        calendarYear: currentYear,
        standardBalance: Math.round(P),
        prepayBalance: Math.round(prepayBalance),
        principalPaid: Math.round(lump),
        interestPaid: 0,
      },
    ];

    let yearlyPrincipal = 0;
    let yearlyInterest = 0;
    let prepayPaidOff = prepayBalance === 0;

    for (let m = 1; m <= totalMonths; m++) {
      // Standard path
      const stdInt = stdBalance * r;
      const stdPrin = Math.min(stdBalance, emi - stdInt);
      stdBalance = Math.max(0, stdBalance - stdPrin);
      stdTotalInterest += stdInt;

      // Prepayment path
      if (!prepayPaidOff) {
        const preInt = prepayBalance * r;
        const totalPayment = emi + extra;
        const prePrin = Math.min(prepayBalance, Math.max(0, totalPayment - preInt));
        prepayBalance = Math.max(0, prepayBalance - prePrin);
        prepayTotalInterest += preInt;
        yearlyPrincipal += prePrin;
        yearlyInterest += preInt;

        if (prepayBalance <= 0.5) {
          prepayBalance = 0;
          prepayMonths = m;
          prepayPaidOff = true;
        }
      }

      if (m % 12 === 0 || m === totalMonths) {
        const yr = Math.ceil(m / 12);
        chartData.push({
          year: yr,
          calendarYear: currentYear + yr,
          standardBalance: Math.round(stdBalance),
          prepayBalance: Math.round(prepayBalance),
          principalPaid: Math.round(yearlyPrincipal),
          interestPaid: Math.round(yearlyInterest),
        });
        yearlyPrincipal = 0;
        yearlyInterest = 0;
      }
    }

    const totalStandardPayment = P + stdTotalInterest;
    const totalPrepayPayment = P + prepayTotalInterest;
    const interestSaved = Math.max(0, stdTotalInterest - prepayTotalInterest);
    const monthsSaved = Math.max(0, totalMonths - prepayMonths);
    const principalPct = totalStandardPayment > 0 ? Math.round((P / totalStandardPayment) * 100) : 100;
    const interestPct = 100 - principalPct;

    return {
      emi,
      totalStandardInterest: stdTotalInterest,
      totalStandardPayment,
      totalPrepayInterest: prepayTotalInterest,
      totalPrepayPayment,
      interestSaved,
      monthsSaved,
      prepayMonths,
      totalMonths,
      principalPct,
      interestPct,
      chartData,
    };
  }, [loanAmount, annualRate, tenureYears, extraMonthly, lumpSumPrepay]);

  const handleCopySummary = () => {
    const text = `${currentMode.badge} Summary:
• Loan Amount: ${formatMoney(loanAmount, currency.symbol)} @ ${annualRate}% for ${tenureYears} yrs
• Monthly EMI: ${formatMoney(results.emi, currency.symbol)}/mo
• Standard Total Interest: ${formatMoney(results.totalStandardInterest, currency.symbol)}
• With Extra ${formatMoney(extraMonthly, currency.symbol)}/mo Prepayment: Save ${formatMoney(results.interestSaved, currency.symbol)} & pay off ${formatMonthsToYrs(results.monthsSaved)} earlier!
Calculated via: https://sciencenewshub.click/loan-emi-calculator`;

    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const faqs = [
    {
      q: 'How is Loan EMI calculated every month?',
      a: 'Monthly EMI uses the standard reducing-balance amortization formula: EMI = [P × R × (1 + R)^N] / [(1 + R)^N − 1], where P is the loan principal, R is the monthly interest rate (annual rate divided by 12), and N is the total number of monthly installments.',
    },
    {
      q: 'How does Home Loan Prepayment save so much interest?',
      a: 'Every extra dollar you pay directly reduces your remaining principal balance. Because future monthly interest is calculated on the lower principal, even a small extra monthly payment (e.g., $200–$300/month) compounds into tens of thousands in interest savings and shaves years off a 20–30 year mortgage.',
    },
    {
      q: 'How is a Gold Loan EMI different from a Home or Personal Loan?',
      a: 'Gold loans are secured by gold jewelry or bullion (typically 75%–80% Loan-to-Value), offering lower interest rates (8%–12%) and shorter tenures (6 months to 3 years) than unsecured personal loans, often with minimal documentation and flexible bullet or EMI repayment options.',
    },
    {
      q: 'What is the difference between a HELOC and a standard Home Loan?',
      a: 'A standard home loan (mortgage) gives you a fixed lump sum with fixed monthly EMIs from day one. A HELOC (Home Equity Line of Credit) works like a revolving credit line secured by your home equity, typically featuring a variable interest rate and an initial draw period before full repayment begins.',
    },
    {
      q: 'Should I choose a shorter tenure or make extra monthly prepayments?',
      a: 'A shorter tenure guarantees lower total interest but locks you into a higher mandatory monthly EMI. Choosing a slightly longer tenure while making voluntary extra monthly prepayments gives you the same interest savings with safety flexibility during tight financial months.',
    },
  ];

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Loan & EMI Prepayment Calculator — Home, Gold, Car, Personal & Business Loans',
        url: 'https://sciencenewshub.click/loan-emi-calculator',
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        description:
          'Free interactive Loan & EMI Calculator with Home Loan Prepayment savings simulator, Gold Loan, Car Loan, Business Loan, and Education Loan modes, plus dual Recharts amortization curves.',
      },
      {
        '@type': 'Article',
        headline:
          'Loan & EMI Prepayment Guide: Monthly Payment Formula, Gold vs Home vs Business Loans & How to Save Thousands in Interest',
        description:
          'Complete guide to calculating monthly loan EMIs, reducing mortgage interest with prepayments, comparing Home, Gold, Car, Personal, Business, Education loans and HELOCs.',
        author: {
          '@type': 'Person',
          name: 'Dulaksha Sandeepa',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Daily Science News',
          url: 'https://sciencenewshub.click',
        },
        mainEntityOfPage: 'https://sciencenewshub.click/loan-emi-calculator',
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
            name: 'Loan & EMI Calculator',
            item: 'https://sciencenewshub.click/loan-emi-calculator',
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

  const displayedRows = showFullTable ? results.chartData : results.chartData.slice(0, 11);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-clip">
        <SEOHead
          title="Loan & EMI Calculator — Home, Gold, Car, Personal & Business Loan Prepayment"
          description="Free interactive Loan & EMI Calculator for Home Loans, Gold Loans, Car Loans, Personal, Business & Education Loans. Simulate extra monthly prepayments, view amortization curves, and save thousands in interest."
          keywords="loan emi calculator, home loan emi calculator, home loan prepayment calculator, gold loan emi calculator, business loan emi calculator, personal loan calculator, car loan emi calculator, education loan calculator, heloc loan calculator, monthly loan payment calculator"
          canonicalUrl="https://sciencenewshub.click/loan-emi-calculator"
          ogType="website"
          schema={pageSchema}
        />

        <Header />

        <main className="flex-1">
          {/* Futuristic Hero & Interactive Loan EMI Calculator */}
          <section className="relative py-10 md:py-16 border-b overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl aurora-blob-1"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl aurora-blob-2"
            />

            <div className="relative z-10 container mx-auto px-4 max-w-6xl space-y-8">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                <span>/</span>
                <Link to="/health-tools" className="hover:text-primary transition-colors">Tools Directory</Link>
                <span>/</span>
                <span className="text-foreground font-semibold">Loan &amp; EMI Prepayment Calculator</span>
              </nav>

              {/* SEO H1 */}
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  <Landmark size={14} /> Interactive Amortization &amp; Prepayment Engine
                </div>

                <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-tight">
                  Loan &amp; EMI{' '}
                  <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">
                    Prepayment Calculator
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Calculate exact monthly EMIs for{' '}
                  <strong className="text-foreground font-semibold">Home, Gold, Car, Personal, Business &amp; Education Loans</strong>—and test extra monthly prepayments to see how many years and thousands in interest you can save.
                </p>
              </div>

              {/* Loan Mode Tabs + Currency Switcher */}
              <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
                <div className="flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl glass-pill">
                  {LOAN_MODES.map((m) => {
                    const Icon = m.icon;
                    const active = loanType === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleModeSwitch(m)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <Icon size={14} className={active ? '' : m.accent} />
                        {m.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1 p-1 rounded-2xl glass-pill">
                  {CURRENCIES.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setCurrencyCode(c.code)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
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

              {/* Main Calculator 2-Column Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Sliders & Prepayment Controls */}
                <div className="lg:col-span-5 rounded-[28px] glass-panel p-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-border/60 pb-3">
                    <h2 className="text-base font-extrabold flex items-center gap-2 text-foreground">
                      <Sliders size={16} className="text-sky-500" /> {currentMode.badge}
                    </h2>
                    <span className="text-[11px] font-semibold text-muted-foreground">Live EMI</span>
                  </div>

                  {/* Loan Amount */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="loan-amount" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Loan Amount
                      </label>
                      <div className="flex items-center gap-1 bg-background/80 border rounded-xl px-2.5 py-1">
                        <span className="text-xs font-bold text-muted-foreground">{currency.symbol}</span>
                        <input
                          id="loan-amount"
                          type="number"
                          min={500}
                          max={50000000}
                          step={currentMode.step}
                          value={loanAmount}
                          onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))}
                          className="w-28 bg-transparent text-right text-sm font-black text-foreground focus:outline-none"
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      min={1000}
                      max={currentMode.maxAmount}
                      step={currentMode.step}
                      value={Math.min(currentMode.maxAmount, loanAmount)}
                      onChange={(e) => setLoanAmount(Number(e.target.value))}
                      aria-label="Loan amount slider"
                      className="w-full accent-sky-500 cursor-pointer"
                    />
                  </div>

                  {/* Annual Interest Rate */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="loan-rate" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Interest Rate (Annual)
                      </label>
                      <div className="flex items-center gap-1 bg-background/80 border rounded-xl px-2.5 py-1">
                        <input
                          id="loan-rate"
                          type="number"
                          min={0.5}
                          max={35}
                          step={0.1}
                          value={annualRate}
                          onChange={(e) => setAnnualRate(Math.max(0, Math.min(35, Number(e.target.value))))}
                          className="w-16 bg-transparent text-right text-sm font-black text-sky-500 focus:outline-none"
                        />
                        <span className="text-xs font-bold text-muted-foreground">%</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={24}
                      step={0.1}
                      value={Math.min(24, annualRate)}
                      onChange={(e) => setAnnualRate(Number(e.target.value))}
                      aria-label="Annual interest rate slider"
                      className="w-full accent-indigo-500 cursor-pointer"
                    />
                  </div>

                  {/* Loan Tenure */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="loan-tenure" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Loan Tenure
                      </label>
                      <span className="text-sm font-black text-foreground bg-background/80 border rounded-xl px-3 py-1">
                        {tenureYears} {tenureYears === 1 ? 'Year' : 'Years'} ({Math.round(tenureYears * 12)} mo)
                      </span>
                    </div>
                    <input
                      id="loan-tenure"
                      type="range"
                      min={1}
                      max={35}
                      step={1}
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      aria-label="Loan tenure in years slider"
                      className="w-full accent-purple-500 cursor-pointer"
                    />
                  </div>

                  {/* Prepayment Savings Box */}
                  <div className="pt-4 border-t border-border/60 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      <Zap size={14} /> Prepayment Savings Simulator
                    </div>

                    {/* Extra Monthly Prepayment */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label htmlFor="extra-monthly" className="text-xs font-bold text-muted-foreground">
                          Extra Monthly Payment
                        </label>
                        <div className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-2.5 py-1">
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">+{currency.symbol}</span>
                          <input
                            id="extra-monthly"
                            type="number"
                            min={0}
                            max={100000}
                            step={50}
                            value={extraMonthly}
                            onChange={(e) => setExtraMonthly(Math.max(0, Number(e.target.value)))}
                            className="w-20 bg-transparent text-right text-sm font-black text-emerald-600 dark:text-emerald-400 focus:outline-none"
                          />
                        </div>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={2500}
                        step={50}
                        value={Math.min(2500, extraMonthly)}
                        onChange={(e) => setExtraMonthly(Number(e.target.value))}
                        aria-label="Extra monthly prepayment slider"
                        className="w-full accent-emerald-500 cursor-pointer"
                      />
                    </div>

                    {/* One-Time Lump Sum Prepayment */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label htmlFor="lump-prepay" className="text-xs font-bold text-muted-foreground">
                          One-Time Lump Sum Prepayment
                        </label>
                        <div className="flex items-center gap-1 bg-background/80 border rounded-xl px-2.5 py-1">
                          <span className="text-xs font-bold text-muted-foreground">{currency.symbol}</span>
                          <input
                            id="lump-prepay"
                            type="number"
                            min={0}
                            max={loanAmount}
                            step={1000}
                            value={lumpSumPrepay}
                            onChange={(e) => setLumpSumPrepay(Math.max(0, Number(e.target.value)))}
                            className="w-24 bg-transparent text-right text-sm font-black text-foreground focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Live EMI KPI, Prepayment Savings Banner & Dual Amortization Curve */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Top KPI Hero Panel */}
                  <div className="rounded-[28px] glass-panel p-6 space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Standard Monthly EMI Payment
                        </span>
                        <motion.div
                          key={Math.round(results.emi)}
                          initial={{ scale: 0.96, opacity: 0.7 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.2 }}
                          className="text-4xl sm:text-5xl font-black bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 bg-clip-text text-transparent mt-1"
                        >
                          {formatMoney(results.emi, currency.symbol)}
                          <span className="text-base font-bold text-muted-foreground"> /mo</span>
                        </motion.div>
                        {extraMonthly > 0 && (
                          <p className="text-xs font-semibold text-muted-foreground mt-1">
                            With Prepayment:{' '}
                            <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">
                              {formatMoney(results.emi + extraMonthly, currency.symbol)}/mo
                            </span>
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

                    {/* Killer Feature: Prepayment Savings Banner */}
                    <div className="rounded-2xl border border-emerald-500/35 bg-gradient-to-r from-emerald-500/10 via-sky-500/10 to-indigo-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-500 shrink-0">
                          <PiggyBank size={20} />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                            Prepayment Savings Unlocked
                          </span>
                          {results.interestSaved > 0 ? (
                            <p className="text-sm sm:text-base font-black text-foreground">
                              Save{' '}
                              <span className="text-emerald-600 dark:text-emerald-400">
                                {formatMoney(results.interestSaved, currency.symbol)}
                              </span>{' '}
                              &amp; finish{' '}
                              <span className="text-sky-600 dark:text-sky-400">
                                {formatMonthsToYrs(results.monthsSaved)} earlier!
                              </span>
                            </p>
                          ) : (
                            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                              Drag the Extra Monthly Payment slider to watch your interest savings grow!
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-background/70 border self-start sm:self-center">
                        <Clock size={13} className="text-sky-500" />
                        Debt-Free in <span className="text-sky-500">{formatMonthsToYrs(results.prepayMonths)}</span>
                      </div>
                    </div>

                    {/* Principal vs Interest Visual Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-sky-500">Principal ({results.principalPct}%)</span>
                        <span className="text-rose-500">Total Interest ({results.interestPct}%)</span>
                      </div>
                      <div className="h-3 w-full rounded-full overflow-hidden bg-muted flex">
                        <div
                          className="h-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-300"
                          style={{ width: `${results.principalPct}%` }}
                        />
                        <div
                          className="h-full bg-gradient-to-r from-amber-500 to-rose-500 transition-all duration-300"
                          style={{ width: `${results.interestPct}%` }}
                        />
                      </div>
                    </div>

                    {/* 3 Breakdown Stat Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-2xl border bg-background/60 p-3.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                          Principal Amount
                        </span>
                        <span className="text-lg font-black text-sky-500">
                          {formatMoney(loanAmount, currency.symbol)}
                        </span>
                      </div>
                      <div className="rounded-2xl border bg-background/60 p-3.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                          Total Interest (Standard)
                        </span>
                        <span className="text-lg font-black text-rose-500">
                          {formatMoney(results.totalStandardInterest, currency.symbol)}
                        </span>
                      </div>
                      <div className="rounded-2xl border bg-background/60 p-3.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                          Total Payable (Prepay)
                        </span>
                        <span className="text-lg font-black text-emerald-500">
                          {formatMoney(results.totalPrepayPayment, currency.symbol)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Dual Amortization Balance Curve (Recharts) */}
                  <div className="rounded-[28px] glass-panel p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="text-base font-extrabold text-foreground flex items-center gap-2">
                          <Sparkles size={16} className="text-sky-500" /> Loan Payoff Curve: Standard vs. Prepayment
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          Watch how extra monthly payments drop your loan balance to zero years faster
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-bold">
                        <span className="flex items-center gap-1.5 text-rose-500">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> Standard
                        </span>
                        <span className="flex items-center gap-1.5 text-emerald-500">
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> With Prepayment
                        </span>
                      </div>
                    </div>

                    <div className="h-72 sm:h-80 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={results.chartData} margin={{ top: 10, right: 12, left: 4, bottom: 0 }}>
                          <defs>
                            <linearGradient id="stdLoanGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.35} />
                              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.02} />
                            </linearGradient>
                            <linearGradient id="prepayLoanGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.45} />
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0.04} />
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
                                    <span className="text-rose-500 font-semibold">Standard Balance:</span>
                                    <span className="font-bold text-foreground">
                                      {formatMoney(row.standardBalance, currency.symbol)}
                                    </span>
                                  </div>
                                  <div className="flex items-center justify-between gap-4">
                                    <span className="text-emerald-500 font-semibold">Prepay Balance:</span>
                                    <span className="font-black text-foreground">
                                      {formatMoney(row.prepayBalance, currency.symbol)}
                                    </span>
                                  </div>
                                </div>
                              );
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="standardBalance"
                            stroke="#f43f5e"
                            strokeWidth={2.5}
                            fillOpacity={1}
                            fill="url(#stdLoanGrad)"
                          />
                          <Area
                            type="monotone"
                            dataKey="prepayBalance"
                            stroke="#10b981"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#prepayLoanGrad)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>

              {/* Year-by-Year Amortization Table */}
              <div className="rounded-[28px] glass-panel p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-extrabold text-foreground flex items-center gap-2">
                    <TableIcon size={18} className="text-primary" /> Year-by-Year Amortization Schedule
                  </h2>
                  {results.chartData.length > 11 && (
                    <button
                      type="button"
                      onClick={() => setShowFullTable((v) => !v)}
                      className="text-xs font-bold text-primary hover:underline cursor-pointer"
                    >
                      {showFullTable ? 'Show First 10 Years' : `Show All ${tenureYears} Years`}
                    </button>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border/70 text-muted-foreground uppercase text-[11px]">
                        <th className="py-3 pr-4">Year</th>
                        <th className="py-3 px-4">Principal Paid (Yr)</th>
                        <th className="py-3 px-4">Interest Paid (Yr)</th>
                        <th className="py-3 px-4">Standard Balance</th>
                        <th className="py-3 pl-4">Balance (With Prepay)</th>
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
                            {formatMoney(row.principalPaid, currency.symbol)}
                          </td>
                          <td className="py-2.5 px-4 text-rose-600 dark:text-rose-400 font-semibold">
                            {formatMoney(row.interestPaid, currency.symbol)}
                          </td>
                          <td className="py-2.5 px-4 text-muted-foreground font-semibold">
                            {formatMoney(row.standardBalance, currency.symbol)}
                          </td>
                          <td className="py-2.5 pl-4 font-black text-emerald-600 dark:text-emerald-400">
                            {formatMoney(row.prepayBalance, currency.symbol)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              LONG-FORM AEO / GEO / SEO ARTICLE (H2, H3, HR Dividers & Tables)
             ===================================================================== */}
          <article className="py-14 md:py-20 bg-background">
            <div className="container mx-auto px-4 max-w-4xl space-y-10 leading-relaxed text-muted-foreground">
              <header className="space-y-3 border-b pb-8">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                  <ShieldCheck size={14} /> Complete Loan, EMI &amp; Prepayment Guide
                </span>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-foreground">
                  How Loan EMI, Home Loan Prepayment, Gold Loans &amp; HELOCs Work in 2026
                </h2>
                <p className="text-sm sm:text-base">
                  Whether you are comparing a <strong className="text-foreground">Home Loan EMI</strong>, calculating a <strong className="text-foreground">Gold Loan or Business Loan</strong>, or testing how an extra monthly prepayment cuts years off your mortgage, understanding amortization puts tens of thousands of dollars back in your pocket.
                </p>
              </header>

              {/* Section 1 */}
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  1. What Is a Loan EMI and How Is Monthly Payment Calculated?
                </h2>
                <p>
                  An <strong className="text-foreground">Equated Monthly Installment (EMI)</strong> is a fixed monthly payment made by a borrower to a lender over a chosen tenure until both the original loan principal and accrued interest are fully repaid. Early EMIs go mostly toward interest, while later EMIs pay down principal much faster—a process called <strong className="text-foreground">amortization</strong>.
                </p>

                <h3 className="text-xl font-bold text-foreground pt-2">
                  The Standard Monthly Loan EMI Formula
                </h3>
                <div className="rounded-2xl border bg-card p-5 font-mono text-xs sm:text-sm text-foreground space-y-2 overflow-x-auto">
                  <p>
                    <strong>EMI</strong> = [P × R × (1 + R)<sup>N</sup>] ÷ [(1 + R)<sup>N</sup> − 1]
                  </p>
                  <p className="text-xs text-muted-foreground font-sans pt-1">
                    Where <strong>P</strong> = Loan Principal, <strong>R</strong> = Monthly Interest Rate (Annual Rate ÷ 12 ÷ 100), and <strong>N</strong> = Total Monthly Installments (Years × 12).
                  </p>
                </div>
              </section>

              <hr className="border-border" />

              {/* Section 2 */}
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  2. Home Loan Prepayment Calculator: How Extra Payments Save Thousands
                </h2>
                <p>
                  Making even modest <strong className="text-foreground">extra monthly prepayments</strong> on a home loan or mortgage directly shrinks your principal balance, eliminating future compounding interest on every dollar prepaid.
                </p>

                <h3 className="text-xl font-bold text-foreground pt-2">
                  Prepayment Impact Example ($250,000 Home Loan at 7.5% for 20 Years)
                </h3>
                <div className="overflow-x-auto rounded-2xl border bg-card">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b bg-muted/40 text-foreground">
                        <th className="p-3.5 font-bold">Strategy</th>
                        <th className="p-3.5 font-bold">Monthly Outflow</th>
                        <th className="p-3.5 font-bold">Payoff Time</th>
                        <th className="p-3.5 font-bold">Total Interest Saved</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground">Standard EMI Only</td>
                        <td className="p-3.5">$2,014 / mo</td>
                        <td className="p-3.5">20 Years 0 mo</td>
                        <td className="p-3.5">$0</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground">+$250/mo Prepayment</td>
                        <td className="p-3.5">$2,264 / mo</td>
                        <td className="p-3.5 font-bold text-sky-600 dark:text-sky-400">15 Years 10 mo</td>
                        <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">~$55,300 Saved</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold text-foreground">+$500/mo Prepayment</td>
                        <td className="p-3.5">$2,514 / mo</td>
                        <td className="p-3.5 font-bold text-sky-600 dark:text-sky-400">13 Years 2 mo</td>
                        <td className="p-3.5 font-bold text-emerald-600 dark:text-emerald-400">~$89,600 Saved</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <hr className="border-border" />

              {/* Section 3 */}
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  3. Loan Comparison: Home vs. Gold vs. Car vs. Personal vs. Business vs. Education
                </h2>
                <p>
                  Interest rates and tenures vary widely depending on whether your loan is secured by collateral (such as real estate or gold) or unsecured (such as a personal loan):
                </p>

                <div className="overflow-x-auto rounded-2xl border bg-card">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b bg-muted/40 text-foreground">
                        <th className="p-3.5 font-bold">Loan Type</th>
                        <th className="p-3.5 font-bold">Collateral</th>
                        <th className="p-3.5 font-bold">Typical Interest Rate</th>
                        <th className="p-3.5 font-bold">Typical Tenure</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">Home Loan / Mortgage</td>
                        <td className="p-3.5">Property (Secured)</td>
                        <td className="p-3.5 text-emerald-600 dark:text-emerald-400 font-semibold">5.5% – 9.0%</td>
                        <td className="p-3.5">15 – 30 Years</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">Gold Loan EMI</td>
                        <td className="p-3.5">Gold Jewelry (75–80% LTV)</td>
                        <td className="p-3.5 text-amber-600 dark:text-amber-400 font-semibold">8.0% – 12.5%</td>
                        <td className="p-3.5">6 Months – 3 Years</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">Car / Auto Loan</td>
                        <td className="p-3.5">Vehicle (Secured)</td>
                        <td className="p-3.5 font-semibold">5.5% – 10.0%</td>
                        <td className="p-3.5">3 – 7 Years</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">Education Loan</td>
                        <td className="p-3.5">Co-signer / Unsecured</td>
                        <td className="p-3.5 font-semibold">6.0% – 11.0%</td>
                        <td className="p-3.5">5 – 15 Years</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">Business Loan EMI</td>
                        <td className="p-3.5">Assets / Cash Flow</td>
                        <td className="p-3.5 font-semibold">9.0% – 16.0%</td>
                        <td className="p-3.5">2 – 7 Years</td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-bold text-foreground">Personal Loan</td>
                        <td className="p-3.5">Unsecured</td>
                        <td className="p-3.5 text-rose-600 dark:text-rose-400 font-semibold">10.0% – 22.0%</td>
                        <td className="p-3.5">1 – 5 Years</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <hr className="border-border" />

              {/* Section 4: HELOC */}
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  4. HELOC vs. Home Loan vs. Personal Loan: Which Should You Choose?
                </h2>
                <p>
                  A <strong className="text-foreground">HELOC (Home Equity Line of Credit)</strong> lets homeowners borrow against their built-up home equity as a revolving credit line, typically with a 5-to-10 year draw period (often interest-only) followed by a 10-to-20 year repayment period.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong className="text-foreground">Choose a Home Loan / Mortgage</strong> when buying a property and you want predictable fixed monthly EMIs.
                  </li>
                  <li>
                    <strong className="text-foreground">Choose a HELOC</strong> for phased home renovations where you only want to pay interest on the amount you actually draw.
                  </li>
                  <li>
                    <strong className="text-foreground">Choose a Gold Loan or Personal Loan</strong> for short-term liquidity without risking your home equity.
                  </li>
                </ul>
              </section>

              <hr className="border-border" />

              {/* Section 5: FAQ */}
              <section className="space-y-5">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  5. Frequently Asked Questions About Loan EMIs &amp; Prepayment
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

              {/* Authoritative Financial References */}
              <section className="rounded-2xl border bg-card p-5 space-y-2">
                <h3 className="text-sm font-extrabold text-foreground uppercase tracking-wider">
                  Authoritative Financial &amp; Banking References
                </h3>
                <ul className="text-xs text-muted-foreground space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>
                    <a href="https://www.consumerfinance.gov/owning-a-home/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                      Consumer Financial Protection Bureau (CFPB)
                    </a>{' '}
                    — Official Mortgage Amortization, Prepayment &amp; HELOC Borrower Guides.
                  </li>
                  <li>
                    <a href="https://www.federalreserve.gov/releases/g19/current/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                      Federal Reserve Board (G.19 Consumer Credit)
                    </a>{' '}
                    — Consumer Auto, Personal, and Revolving Credit Benchmarks.
                  </li>
                  <li>
                    <a href="https://www.investor.gov/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                      U.S. SEC Investor.gov
                    </a>{' '}
                    — Debt Payoff vs. Investing Return Comparison Principles.
                  </li>
                </ul>
              </section>

              {/* Disclaimer */}
              <div className="rounded-2xl border bg-muted/30 p-5 flex items-start gap-3 text-xs text-muted-foreground">
                <Info size={18} className="text-primary shrink-0 mt-0.5" />
                <p>
                  <strong className="text-foreground">Financial Disclaimer:</strong> This Loan &amp; EMI Prepayment Calculator provides mathematical amortization estimates for educational planning only. Actual lender EMIs may include processing fees, property taxes, mortgage insurance (PMI), or prepayment penalties. Always review your bank&apos;s official loan disclosure and our{' '}
                  <Link to="/disclaimer" className="text-primary font-semibold hover:underline">
                    Website Disclaimer
                  </Link>
                  .
                </p>
              </div>
            </div>
          </article>
        </main>

        <RelatedCalculators current="loan" />

        <Footer />
      </div>
    </MotionConfig>
  );
}
