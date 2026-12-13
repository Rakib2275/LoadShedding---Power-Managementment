import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="public-page info-page">
      <header className="public-header info-header"><Link className="brand" href="/"><span className="brand-mark">R</span>Rakib</Link><nav><Link href="/privacy">Privacy</Link><Link href="/help">Help</Link><Link className="button button-dark" href="/login">Log in</Link></nav></header>
      <section className="info-hero"><span className="eyebrow">TERMS</span><h1>Terms of use</h1><p>Conditions for using schedules, outage tools, account features, and operator information.</p></section>
      <section className="info-content"><div className="policy-card"><h2>Responsible use</h2><p>Use Rakib to access legitimate service information and submit accurate reports. Do not attempt to impersonate staff or disrupt another account.</p><h2>Operational information</h2><p>Schedules and outage status are based on operator-published updates and may change. For safety-critical decisions, also follow official operator notices.</p><h2>Accounts</h2><p>Keep your credentials private and provide accurate account information. Administrators may suspend access that violates these terms or creates operational risk.</p></div></section>
    </main>
  );
}
