import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CookieConsent from './components/CookieConsent.jsx';
import './App.css';

// Route-level code splitting: each page loads only when visited
const HomePage = lazy(() => import('./components/HomePage.jsx'));
const AboutPage = lazy(() => import('./components/AboutPage.jsx'));
const PrivacyPolicyPage = lazy(() => import('./components/PrivacyPolicyPage.jsx'));
const ContactPage = lazy(() => import('./components/ContactPage.jsx'));
const TermsPage = lazy(() => import('./components/TermsPage.jsx'));
const DisclaimerPage = lazy(() => import('./components/DisclaimerPage.jsx'));
const BMICalculatorPage = lazy(() => import('./components/BMICalculatorPage.jsx'));
const PeriodCalculatorPage = lazy(() => import('./components/PeriodCalculatorPage.jsx'));
const CompoundInterestCalculatorPage = lazy(() => import('./components/CompoundInterestCalculatorPage.jsx'));
const HealthToolsHubPage = lazy(() => import('./components/HealthToolsHubPage.jsx'));
const NotFoundPage = lazy(() => import('./components/NotFoundPage.jsx'));

function PageLoader() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground gap-3">
      <div className="h-9 w-9 rounded-full border-2 border-primary/25 border-t-primary animate-spin" />
      <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
        Loading calculator...
      </span>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CookieConsent />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage />} />

          {/* Trust, Legal & AdSense Compliance Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />

          {/* Interactive Health & Clinical Calculators */}
          <Route path="/health-tools" element={<HealthToolsHubPage />} />
          <Route path="/tools" element={<HealthToolsHubPage />} />
          <Route path="/bmi-calculator" element={<BMICalculatorPage />} />
          <Route path="/tools/bmi-calculator" element={<BMICalculatorPage />} />
          <Route path="/period-calculator" element={<PeriodCalculatorPage />} />
          <Route path="/tools/period-calculator" element={<PeriodCalculatorPage />} />
          <Route path="/menses-calculator" element={<PeriodCalculatorPage />} />
          <Route path="/ovulation-calculator" element={<PeriodCalculatorPage />} />
          <Route path="/compound-interest-calculator" element={<CompoundInterestCalculatorPage />} />
          <Route path="/tools/compound-interest-calculator" element={<CompoundInterestCalculatorPage />} />
          <Route path="/sip-calculator" element={<CompoundInterestCalculatorPage />} />
          <Route path="/investment-calculator" element={<CompoundInterestCalculatorPage />} />

          {/* 404 Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
