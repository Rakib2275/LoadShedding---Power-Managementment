import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="public-page info-page">
      <header className="public-header info-header"><Link className="brand" href="/"><span className="brand-mark">R</span>Rakib</Link><nav><Link href="/explore">Explore</Link><Link href="/blog">Blog</Link><Link href="/contact">Contact</Link><Link className="button button-dark" href="/login">Log in</Link></nav></header>
      <section className="info-hero"><span className="eyebrow">ABOUT RAKIB</span><h1>A clearer view of the power network.</h1><p>Rakib gives residents and network teams a shared, accessible view of schedules, coverage areas, outages, and service updates.</p></section>
      <section className="info-content"><div className="info-grid"><article><span className="eyebrow">01 · PURPOSE</span><h2>Reduce uncertainty</h2><p>Organize operator-published information so customers can plan around service windows.</p></article><article><span className="eyebrow">02 · ACCESS</span><h2>Serve every role</h2><p>Customers, operators, managers, and administrators receive tools appropriate to their responsibilities.</p></article><article><span className="eyebrow">03 · TRUST</span><h2>Keep status clear</h2><p>Show clear timestamps, outage progress, and operational coverage instead of vague alerts.</p></article></div></section>
    </main>
  );
}
