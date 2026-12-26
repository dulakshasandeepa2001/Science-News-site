import { Link } from 'react-router-dom';
import NewsletterSubscription from './NewsletterSubscription.jsx';
import { Beaker, Facebook, Twitter, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t mt-16 text-card-foreground transition-colors duration-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Beaker className="h-6 w-6 text-primary" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                Calculator
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Evidence-based interactive clinical calculators including our Period &amp; Ovulation Calculator and Smart BMI &amp; Body Roundness Index (BRI) Calculator.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-muted/60 hover:bg-primary/10 hover:text-primary transition-all active:scale-95" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-muted/60 hover:bg-primary/10 hover:text-primary transition-all active:scale-95" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-muted/60 hover:bg-primary/10 hover:text-primary transition-all active:scale-95" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="mailto:contact@sciencenewshub.click" className="p-2 rounded-full bg-muted/60 hover:bg-primary/10 hover:text-primary transition-all active:scale-95" aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Health Calculators */}
          <div>
            <h3 className="font-bold text-base mb-4 tracking-wide text-foreground">Health Calculators</h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/period-calculator" className="text-rose-500 hover:text-rose-600 transition-colors flex items-center justify-between group font-semibold">
                  <span>Period &amp; Ovulation Calculator</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/bmi-calculator" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors flex items-center justify-between group font-semibold">
                  <span>Smart BMI &amp; BRI Calculator</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/compound-interest-calculator" className="text-amber-600 dark:text-amber-400 hover:text-amber-500 transition-colors flex items-center justify-between group font-semibold">
                  <span>Compound Interest &amp; SIP Calculator</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/loan-emi-calculator" className="text-sky-600 dark:text-sky-400 hover:text-sky-500 transition-colors flex items-center justify-between group font-semibold">
                  <span>Loan &amp; EMI Prepayment Calculator</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/health-tools" className="text-muted-foreground hover:text-primary transition-colors flex items-center justify-between group">
                  <span>Health Tools Directory</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/ovulation-calculator" className="text-muted-foreground hover:text-primary transition-colors flex items-center justify-between group">
                  <span>Ovulation &amp; Fertile Window</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link to="/menses-calculator" className="text-muted-foreground hover:text-primary transition-colors flex items-center justify-between group">
                  <span>Menses Cycle Predictor</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Editorial Info */}
          <div>
            <h3 className="font-bold text-base mb-4 tracking-wide text-foreground">Information &amp; Legal</h3>
            <ul className="space-y-2.5 text-sm font-medium">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors font-semibold">About Us</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link to="/disclaimer" className="text-muted-foreground hover:text-primary transition-colors">Medical &amp; Website Disclaimer</Link></li>
              <li><a href="/sitemap.xml" className="text-muted-foreground hover:text-primary transition-colors">XML Sitemap</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <NewsletterSubscription variant="compact" source="footer" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground text-center sm:text-left">
          <p>&copy; {currentYear} Daily Calculator. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/privacy-policy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <span>•</span>
            <Link to="/disclaimer" className="hover:text-foreground transition-colors">Disclaimer</Link>
            <span>•</span>
            <Link to="/about" className="hover:text-foreground transition-colors">About Us</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
