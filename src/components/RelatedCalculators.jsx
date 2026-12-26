import { Link } from 'react-router-dom';
import { Droplets, Scale, TrendingUp, Landmark, ArrowRight, Sparkles } from 'lucide-react';

const ALL_CALCULATORS = [
  {
    id: 'period',
    title: 'Period & Ovulation Calculator',
    path: '/period-calculator',
    icon: Droplets,
    accent: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    hoverBorder: 'hover:border-rose-500/50',
    description:
      'Forecast upcoming menstrual periods, 6-day fertile window, and peak ovulation day with ACOG & NHS guidance.',
  },
  {
    id: 'bmi',
    title: 'Smart BMI & Body Roundness Index (BRI) Calculator',
    path: '/bmi-calculator',
    icon: Scale,
    accent: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    hoverBorder: 'hover:border-emerald-500/50',
    description:
      'Measure BMI, visceral Body Roundness Index (BRI), Ponderal Index, WHO Asian cutoffs, and GLP-1 eligibility.',
  },
  {
    id: 'compound',
    title: 'Compound Interest & SIP Wealth Calculator',
    path: '/compound-interest-calculator',
    icon: TrendingUp,
    accent: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    hoverBorder: 'hover:border-amber-500/50',
    description:
      'Simulate exponential portfolio growth with monthly SIPs, Rule of 72, inflation adjustment, and your $1M milestone.',
  },
  {
    id: 'loan',
    title: 'Loan & EMI Prepayment Calculator',
    path: '/loan-emi-calculator',
    icon: Landmark,
    accent: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
    hoverBorder: 'hover:border-sky-500/50',
    description:
      'Calculate Home, Gold, Car, Personal & Business Loan EMIs and see how extra monthly prepayments save thousands.',
  },
];

export default function RelatedCalculators({ current }) {
  const items = ALL_CALCULATORS.filter((c) => c.id !== current);

  return (
    <section className="py-12 border-t bg-muted/15">
      <div className="container mx-auto px-4 max-w-5xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles size={13} /> Explore More Free Tools
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-foreground mt-1">
              Related Interactive Calculators
            </h2>
          </div>
          <Link
            to="/health-tools"
            className="text-xs sm:text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            View All Calculators <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`group rounded-2xl glass-panel p-5 flex items-start gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${item.hoverBorder}`}
              >
                <div className={`p-3 rounded-xl border shrink-0 ${item.accent}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <h3 className="font-extrabold text-base text-foreground group-hover:text-primary transition-colors flex items-center justify-between gap-2">
                    <span>{item.title}</span>
                    <ArrowRight
                      size={15}
                      className="shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                    />
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
