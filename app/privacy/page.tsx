import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="public-page info-page">
      <header className="public-header info-header"><Link className="brand" href="/"><span className="brand-mark">R</span>Rakib</Link><nav><Link href="/terms">Terms</Link><Link href="/help">Help</Link><Link className="button button-dark" href="/login">Log in</Link></nav></header>
      <section className="info-hero"><span className="eyebrow">PRIVACY</span><h1>Privacy policy</h1><p>How Rakib handles account, service, and communication information.</p></section>
      <section className="info-content"><div className="policy-card"><h2>Information we use</h2><p>We use account details, profile information, submitted outage reports, and payment records needed to operate the service.</p><h2>How information is protected</h2><p>Authenticated features use secure session tokens. Access is restricted according to the signed-in account role.</p><h2>Your choices</h2><p>You can request account review or removal by contacting the support team. Newsletter subscriptions can be stopped by using the unsubscribe link included in future messages.</p></div></section>
    </main>
  );
}
