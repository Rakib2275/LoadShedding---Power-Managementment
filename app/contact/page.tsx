"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function ContactPage() {
  const [sent,setSent]=useState(false);
  const [loading,setLoading]=useState(false);
  function submit(event:FormEvent<HTMLFormElement>) { event.preventDefault(); setLoading(true); window.setTimeout(()=>{setLoading(false);setSent(true);event.currentTarget.reset();},650); }
  return (
    <main className="public-page info-page">
      <header className="public-header info-header"><Link className="brand" href="/"><span className="brand-mark">R</span>Rakib</Link><nav><Link href="/about">About</Link><Link href="/help">Help</Link><Link href="/blog">Blog</Link><Link className="button button-dark" href="/login">Log in</Link></nav></header>
      <section className="info-hero"><span className="eyebrow">CONTACT</span><h1>Talk with the Rakib team.</h1><p>Send a message about account access, network feedback, or partnership opportunities.</p></section>
      <section className="info-content contact-layout"><aside className="contact-card"><h2>Support details</h2><p><b>Email</b><br />support@rakib.example</p><p><b>Phone</b><br />+975 17 000 000</p><p><b>Office hours</b><br />Monday–Friday, 9:00 AM–5:00 PM</p></aside><form className="contact-form" onSubmit={submit}><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" type="email" required placeholder="you@example.com" /></label><label className="full">Topic<select name="topic"><option>Account support</option><option>Schedule feedback</option><option>Outage reporting</option><option>Partnership</option></select></label><label className="full">Message<textarea name="message" required placeholder="Describe how we can help" /></label>{sent && <p className="form-notice" role="status" style={{gridColumn:"1/-1"}}>Your message is ready for the support team. We will reply by email.</p>}<button className="button button-dark" disabled={loading} type="submit">{loading?"Sending…":"Send message"}</button></form></section>
    </main>
  );
}
