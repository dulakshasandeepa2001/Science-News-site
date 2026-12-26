import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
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
const LoanEMICalculatorPage = lazy(() => import('./components/LoanEMICalculatorPage.jsx'));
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
          {/* Canonical Core Pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />

          {/* Canonical Interactive Calculators */}
          <Route path="/health-tools" element={<HealthToolsHubPage />} />
          <Route path="/bmi-calculator" element={<BMICalculatorPage />} />
          <Route path="/period-calculator" element={<PeriodCalculatorPage />} />
          <Route path="/compound-interest-calculator" element={<CompoundInterestCalculatorPage />} />
          <Route path="/loan-emi-calculator" element={<LoanEMICalculatorPage />} />

          {/* Clean Canonical Redirects for Alias Routes (prevents duplicate indexing) */}
          <Route path="/tools" element={<Navigate to="/health-tools" replace />} />
          <Route path="/tools/bmi-calculator" element={<Navigate to="/bmi-calculator" replace />} />
          <Route path="/tools/period-calculator" element={<Navigate to="/period-calculator" replace />} />
          <Route path="/menses-calculator" element={<Navigate to="/period-calculator" replace />} />
          <Route path="/ovulation-calculator" element={<Navigate to="/period-calculator" replace />} />
          <Route path="/tools/compound-interest-calculator" element={<Navigate to="/compound-interest-calculator" replace />} />
          <Route path="/sip-calculator" element={<Navigate to="/compound-interest-calculator" replace />} />
          <Route path="/investment-calculator" element={<Navigate to="/compound-interest-calculator" replace />} />
          <Route path="/emi-calculator" element={<Navigate to="/loan-emi-calculator" replace />} />
          <Route path="/home-loan-calculator" element={<Navigate to="/loan-emi-calculator" replace />} />
          <Route path="/mortgage-calculator" element={<Navigate to="/loan-emi-calculator" replace />} />
          <Route path="/loan-calculator" element={<Navigate to="/loan-emi-calculator" replace />} />
          <Route path="/gold-loan-calculator" element={<Navigate to="/loan-emi-calculator" replace />} />

          {/* 404 Fallback */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
