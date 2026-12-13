import Link from "next/link";

export default function HelpPage() {
  return (
    <main className="public-page info-page">
      <header className="public-header info-header"><Link className="brand" href="/"><span className="brand-mark">R</span>Rakib</Link><nav><Link href="/explore">Explore</Link><Link href="/contact">Contact</Link><Link href="/blog">Blog</Link><Link className="button button-dark" href="/login">Log in</Link></nav></header>
      <section className="info-hero"><span className="eyebrow">HELP CENTER</span><h1>Find answers and continue confidently.</h1><p>Common guidance for accounts, schedules, outages, and payments.</p></section>
      <section className="info-content faq-section"><div><h2>Popular topics</h2></div><div className="faq-list"><details open><summary>How do I create an account?</summary><p>Select Create account, enter your name and email, then verify the code sent to your inbox.</p></details><details><summary>How do I find a schedule?</summary><p>Sign in and open Schedules, or explore an area and follow the schedule link.</p></details><details><summary>How do I report an outage?</summary><p>Open Outages and complete the report form with the affected area, type, priority, and description.</p></details><details><summary>Can I change my profile image?</summary><p>Signed-in users can open the profile image control in the dashboard header and upload a new image.</p></details></div></section>
    </main>
  );
}
