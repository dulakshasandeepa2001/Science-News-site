import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button.jsx';
import {
  Menu,
  X,
  Beaker,
  Sparkles,
  ChevronRight,
  Activity,
  Scale,
  Droplets,
  TrendingUp,
  Landmark,
  Info,
  Mail,
} from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Beaker className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent tracking-tight">
              Calculator
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link
            to="/"
            className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            Home
          </Link>

          <Link
            to="/period-calculator"
            className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            <Droplets className="h-4 w-4 text-rose-500" />
            <span>Period Calculator</span>
          </Link>

          <Link
            to="/bmi-calculator"
            className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            <Scale className="h-4 w-4 text-emerald-500" />
            <span>BMI &amp; BRI</span>
          </Link>

          <Link
            to="/compound-interest-calculator"
            className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            <TrendingUp className="h-4 w-4 text-amber-500" />
            <span>Compound Interest</span>
          </Link>

          <Link
            to="/loan-emi-calculator"
            className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            <Landmark className="h-4 w-4 text-sky-500" />
            <span>Loan EMI</span>
          </Link>

          <Link
            to="/health-tools"
            className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            <Activity className="h-4 w-4 text-primary" />
            <span>Health Tools</span>
          </Link>

          <Link
            to="/about"
            className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            About Us
          </Link>

          <Link
            to="/contact"
            className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
          >
            Contact Us
          </Link>
        </nav>

        {/* Mobile Menu Hamburger Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-full hover:bg-muted"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-primary animate-in spin-in-90 duration-200" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </Button>
        </div>
      </div>

      {/* Interactive Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-b bg-background/98 backdrop-blur-xl animate-in slide-in-from-top-4 duration-300 shadow-2xl overflow-y-auto max-h-[calc(100vh-4rem)]">
          <div className="container mx-auto px-4 py-6 space-y-6">
            {/* Health Tools Section */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground px-3 flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-emerald-500" /> Clinical &amp; Health Calculators
              </span>
              <div className="grid gap-1.5 pt-1">
                <Link
                  to="/period-calculator"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl border bg-rose-500/5 border-rose-500/20 hover:bg-rose-500/10 transition-all text-sm font-semibold"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400">
                      <Droplets className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-foreground">Period &amp; Ovulation Calculator</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground font-normal">
                        Track cycle dates, fertile window &amp; ovulation
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </Link>

                <Link
                  to="/bmi-calculator"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl border bg-emerald-500/5 border-emerald-500/20 hover:bg-emerald-500/10 transition-all text-sm font-semibold"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Scale className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-foreground">Smart BMI &amp; BRI Calculator</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground font-normal">
                        BMI, BRI, Ponderal &amp; GLP-1 Eligibility
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </Link>

                <Link
                  to="/compound-interest-calculator"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl border bg-amber-500/5 border-amber-500/20 hover:bg-amber-500/10 transition-all text-sm font-semibold"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      <TrendingUp className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-foreground">Compound Interest &amp; SIP Calculator</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground font-normal">
                        Wealth growth curve &amp; $1M milestone
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </Link>

                <Link
                  to="/loan-emi-calculator"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl border bg-sky-500/5 border-sky-500/20 hover:bg-sky-500/10 transition-all text-sm font-semibold"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <Landmark className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-foreground">Loan &amp; EMI Prepayment Calculator</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground font-normal">
                        Home, Gold, Car, Personal &amp; Business EMI
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </Link>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-1 pt-2 border-t">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground px-3">Navigation</span>
              <div className="grid gap-1 pt-2">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <span>Home</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>

                <Link
                  to="/health-tools"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Activity className="h-5 w-5 text-emerald-500" />
                    <span>Health Tools Directory</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>

                <Link
                  to="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Info className="h-5 w-5 text-primary" />
                    <span>About Us</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>

                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <span>Contact Us</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </div>
            </div>

            {/* Mobile Footer CTA */}
            <div className="pt-4 border-t flex flex-wrap justify-center gap-3 text-xs text-muted-foreground">
              <Link to="/privacy-policy" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-foreground">Privacy Policy</Link>
              <span>•</span>
              <Link to="/terms" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-foreground">Terms</Link>
              <span>•</span>
              <Link to="/disclaimer" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-foreground">Disclaimer</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
