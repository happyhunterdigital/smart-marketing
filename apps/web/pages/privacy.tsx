import Head from 'next/head';
import Link from 'next/link';
export default function Page() {
  return (
    <main style={{maxWidth:860,margin:'0 auto',padding:'48px 20px',fontFamily:'Inter,Arial,sans-serif',lineHeight:1.7,color:'#111'}}>
      <Head>
        <title>Privacy Policy | Happy Hunter Digital</title>
        <meta name="description" content="How Happy Hunter Digital Smart Marketing handles personal information." />
        <link rel="canonical" href="https://smart-marketing.web.app/privacy" />
      </Head>
      <p><Link href='/'>? Back to home</Link></p>
      <h1>Privacy Policy</h1>
      
<p><strong>Last updated:</strong> 27 December 2026</p>
<h2>1. Who we are</h2><p>Happy Hunter Digital ("we", "us") operates the Smart Marketing platform and related marketing services. Contact: <a href='mailto:motsumitl@happyhunterdigital.com'>motsumitl@happyhunterdigital.com</a>.</p>
<h2>2. Information we collect</h2><ul><li>Account and contact details you provide (name, email, business details).</li><li>Information submitted through forms, audits, CRM and onboarding flows.</li><li>Technical data needed to operate the service securely.</li></ul>
<h2>3. How we use information</h2><ul><li>To provide and improve the Smart Marketing service.</li><li>To respond to enquiries and support requests.</li><li>To communicate service-related updates.</li></ul>
<h2>4. Cookies and analytics</h2><p>Strictly necessary storage may be used for sign-in and site operation. Optional analytics/tracking scripts load only after you accept cookies. If you decline or ignore the banner, no optional analytics scripts are loaded.</p>
<h2>5. Your rights</h2><p>You may request access, correction or deletion of personal information by contacting us.</p>

    </main>
  );
}
