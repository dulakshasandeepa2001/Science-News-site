import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage.jsx';
import AboutPage from './components/AboutPage.jsx';
import PrivacyPolicyPage from './components/PrivacyPolicyPage.jsx';
import ContactPage from './components/ContactPage.jsx';
import TermsPage from './components/TermsPage.jsx';
import DisclaimerPage from './components/DisclaimerPage.jsx';
import BMICalculatorPage from './components/BMICalculatorPage.jsx';
import PeriodCalculatorPage from './components/PeriodCalculatorPage.jsx';
import CompoundInterestCalculatorPage from './components/CompoundInterestCalculatorPage.jsx';
import HealthToolsHubPage from './components/HealthToolsHubPage.jsx';
import NotFoundPage from './components/NotFoundPage.jsx';
import CookieConsent from './components/CookieConsent.jsx';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <CookieConsent />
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
    </BrowserRouter>
  );
}

export default App;
