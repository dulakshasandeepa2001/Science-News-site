import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, '..', 'dist');
const DOMAIN = 'https://sciencenewshub.click';

const PAGES = [
    {
        slug: 'period-calculator',
        title: 'Period Calculator & Ovulation Calendar - Free Menstrual Cycle Predictor',
        description:
            'Predict your next period dates, 6-day fertile window, and peak ovulation day with our free ACOG and NHS guided interactive Period Calculator.',
        h1: 'Period Calculator & Ovulation Calendar',
        summary:
            'Calculate upcoming menstrual periods for the next 6 months, identify your 6-day fertile window and peak ovulation day using the clinical 14-day luteal phase model recommended by ACOG and NHS guidelines.',
        highlights: [
            '6-month predictive menstrual cycle calendar with flow and luteal phase tracking',
            'Peak ovulation day estimation (Cycle Length minus 14 days)',
            '6-day fertile window highlighting highest conception probability days',
            'Evidence-based dysmenorrhea pain relief protocols and clinical red-flag checklists',
        ],
    },
    {
        slug: 'bmi-calculator',
        title: 'Smart BMI & Body Roundness Index (BRI) Calculator - WHO & CDC Standards',
        description:
            'Calculate your Body Mass Index (BMI), Body Roundness Index (BRI), Ponderal Index, WHO Asian cutoffs, and GLP-1 eligibility for free.',
        h1: 'Smart BMI & Body Roundness Index (BRI) Calculator',
        summary:
            'Evaluate body composition using WHO and CDC BMI categories alongside Body Roundness Index (BRI), Waist-to-Height Ratio (WHtR), Ponderal Index, WHO Asian thresholds, and FDA GLP-1 clinical screening criteria.',
        highlights: [
            'Standard healthy adult BMI range: 18.5 to 24.9 kg/m² (WHO Asian cutoff: 18.5 to 22.9)',
            'Body Roundness Index (BRI) estimates visceral abdominal fat better than BMI alone (optimal zone ~3.4 to 5.5)',
            'Supports Metric (kg/cm) and Imperial (lbs/ft-in) units with 100% browser-side privacy',
            'Includes optimal healthy weight range and FDA GLP-1 medication eligibility guidance',
        ],
    },
    {
        slug: 'compound-interest-calculator',
        title: 'Compound Interest & Wealth Growth Calculator (SIP & $1M Milestone)',
        description:
            'Simulate exponential investment growth with monthly SIP deposits, glowing growth curves, Rule of 72 doubling speed, and inflation adjustment.',
        h1: 'Compound Interest & Wealth Growth Calculator (SIP & $1M Milestone)',
        summary:
            'Forecast long-term investment growth combining initial principal and recurring monthly SIP deposits with daily, monthly, quarterly, or annual compounding, inflation-adjusted real purchasing power, Rule of 72 doubling time, and a dynamic When You Hit $1,000,000 milestone tracker.',
        highlights: [
            'Formula: A = P(1 + r/n)^(nt) combined with monthly SIP annuity future value',
            'Rule of 72: Divide 72 by your annual return percentage to estimate years to double',
            'Road to $1M at 9% APY: ~$892/month for 25 years or ~$546/month for 30 years',
            'Supports USD, EUR, GBP, INR, and LKR with inflation-adjusted real value toggle',
        ],
    },
    {
        slug: 'loan-emi-calculator',
        title: 'Loan & EMI Calculator — Home, Gold, Car, Personal & Business Loan Prepayment',
        description:
            'Free interactive Loan & EMI Calculator for Home Loans, Gold Loans, Car Loans, Personal, Business & Education Loans. Simulate extra monthly prepayments and save thousands in interest.',
        h1: 'Loan & EMI Prepayment Calculator',
        summary:
            'Calculate exact monthly EMIs for Home Loans, Gold Loans, Car Loans, Personal Loans, Business Loans, and Education Loans across 6 currencies, with an interactive Extra Monthly Prepayment savings simulator and dual amortization curve.',
        highlights: [
            'Standard EMI Formula: [P × R × (1+R)^N] ÷ [(1+R)^N − 1]',
            '6 dedicated loan modes: Home Loan, Gold Loan EMI, Car Loan, Personal Loan, Business Loan, Education Loan',
            'Extra monthly prepayment simulator showing exact interest saved and years shaved off your loan',
            'Includes 2026 interest rate comparison table and HELOC vs. Home Loan guide',
        ],
    },
    {
        slug: 'health-tools',
        title: 'Interactive Calculators & Health Tools Directory',
        description:
            'Explore our free interactive clinical and financial calculators: Period Calculator, Smart BMI & BRI Calculator, and Compound Interest Calculator.',
        h1: 'Interactive Calculators & Tools Directory',
        summary:
            'Access all free, evidence-based interactive calculators published by Daily Science News, including Period & Ovulation Calculator, Smart BMI & BRI Calculator, and Compound Interest & SIP Wealth Calculator.',
        highlights: [
            'Period Calculator & Ovulation Calendar (/period-calculator)',
            'Smart BMI & Body Roundness Index Calculator (/bmi-calculator)',
            'Compound Interest & Wealth Growth Calculator (/compound-interest-calculator)',
        ],
    },
    {
        slug: 'about',
        title: 'About Us & Editorial Standards - Daily Science News',
        description:
            'Learn about Daily Science News, our clinical verification methodology, and founder Dulaksha Sandeepa.',
        h1: 'About Us & Editorial Standards',
        summary:
            'Daily Science News is founded by Dulaksha Sandeepa to deliver accurate, transparent, peer-reviewed interactive health and financial calculators guided by WHO, CDC, ACOG, and NHS references.',
        highlights: [],
    },
    {
        slug: 'contact',
        title: 'Contact Us - Daily Science News',
        description:
            'Get in touch with the Daily Science News team for feedback, calculator inquiries, or editorial support.',
        h1: 'Contact Us',
        summary:
            'Reach the Daily Science News editorial and calculator support team at contact@sciencenewshub.click.',
        highlights: [],
    },
    {
        slug: 'privacy-policy',
        title: 'Privacy Policy - Daily Science News',
        description:
            'GDPR, CCPA, and Google AdSense cookie compliance and privacy disclosures for Daily Science News.',
        h1: 'Privacy Policy',
        summary:
            'All calculator inputs are processed locally in your browser. Review our GDPR, CCPA, and Google AdSense cookie policies.',
        highlights: [],
    },
    {
        slug: 'terms',
        title: 'Terms of Service - Daily Science News',
        description: 'User agreement and terms of service for using Daily Science News calculators and content.',
        h1: 'Terms of Service',
        summary: 'Terms and conditions governing use of Daily Science News interactive calculators and educational guides.',
        highlights: [],
    },
    {
        slug: 'disclaimer',
        title: 'Medical, Financial & Website Disclaimer - Daily Science News',
        description: 'Important medical and financial educational disclaimers for our interactive calculators.',
        h1: 'Medical, Financial & Website Disclaimer',
        summary:
            'All health and financial calculators are provided for educational and informational awareness only and do not constitute medical or financial advice.',
        highlights: [],
    },
];

const baseHtmlPath = path.join(distDir, 'index.html');
if (!fs.existsSync(baseHtmlPath)) {
    console.error('dist/index.html not found. Run vite build first.');
    process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

for (const page of PAGES) {
    const url = `${DOMAIN}/${page.slug}`;
    const highlightsHtml = page.highlights.length
        ? `<ul>${page.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>`
        : '';

    const crawlerBlock = `
      <header class="sr-only" aria-hidden="true" style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border: 0;">
        <h1>${page.h1}</h1>
        <p>${page.summary}</p>
        ${highlightsHtml}
      </header>`;

    const html = baseHtml
        .replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`)
        .replace(/(<meta name="description" content=")[^"]*"/, `$1${page.description}"`)
        .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${page.title}"`)
        .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${page.description}"`)
        .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
        .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${page.title}"`)
        .replace(/(<meta name="twitter:description" content=")[^"]*"/, `$1${page.description}"`)
        .replace(/(<link rel="canonical" id="canonical-url" href=")[^"]*"/, `$1${url}"`)
        .replace(/<header class="sr-only"[\s\S]*?<\/header>/, crawlerBlock.trim());

    const outDir = path.join(distDir, page.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
}

console.log(`✓ Prerendered AEO/GEO static SEO HTML for ${PAGES.length} routes.`);