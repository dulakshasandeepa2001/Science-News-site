import { Link } from 'react-router-dom';
import {
  Home,
  ArrowRight,
  FileQuestion,
  Droplets,
  Scale,
  Activity,
} from 'lucide-react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import SEOHead from './SEOHead.jsx';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEOHead
        title="404 - Page Not Found | Daily Calculator"
        description="The page you are looking for could not be found. Explore our Period & Ovulation Calculator and Smart BMI & Body Roundness Index (BRI) Calculator."
        noindex={true}
      />
      <Header />

      <main className="flex-1 py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-destructive/10 text-destructive border border-destructive/20">
            <FileQuestion className="w-4 h-4" /> 404: Page Not Found
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            We Couldn&apos;t Find That Page
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
            The page you requested may have been moved or removed. Use one of our interactive health calculators or return to the homepage below.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:bg-primary/90 transition-all text-sm shadow-sm"
            >
              <Home className="w-4 h-4" /> Back to Home
            </Link>
            <Link
              to="/period-calculator"
              className="inline-flex items-center gap-2 bg-rose-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-rose-700 transition-all text-sm shadow-sm"
            >
              <Droplets className="w-4 h-4" /> Period Calculator <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/bmi-calculator"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-emerald-700 transition-all text-sm shadow-sm"
            >
              <Scale className="w-4 h-4" /> BMI &amp; BRI Calculator <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/health-tools"
              className="inline-flex items-center gap-2 border bg-card text-foreground font-semibold px-6 py-3 rounded-xl hover:bg-muted transition-all text-sm"
            >
              <Activity className="w-4 h-4" /> Health Tools
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFoundPage;
