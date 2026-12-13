"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { apiRequest } from "@/lib/api";

export default function ContactPage() {
  const [sent,setSent]=useState(false);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  async function submit(event:FormEvent<HTMLFormElement>) {
   event.preventDefault();
   const form=event.currentTarget;
   const formData=new FormData(form);
   setLoading(true);setSent(false);setError("");
   try {
    await apiRequest<null>("/api/v1/contact",{method:"POST",body:JSON.stringify({
     name:String(formData.get("name")||""),
     email:String(formData.get("email")||""),
     topic:String(formData.get("topic")||""),
     message:String(formData.get("message")||""),
    })});
    setSent(true);
    form.reset();
   } catch(requestError){
    setError(requestError instanceof Error?requestError.message:"Unable to send your message.");
   } finally {
    setLoading(false);
   }
  }
  return (
    <main className="public-page info-page">
      <header className="public-header info-header"><Link className="brand" href="/"><span className="brand-mark">R</span>Rakib</Link><nav><Link href="/about">About</Link><Link href="/help">Help</Link><Link href="/blog">Blog</Link><Link className="button button-dark" href="/login">Log in</Link></nav></header>
      <section className="info-hero"><span className="eyebrow">CONTACT</span><h1>Talk with the Rakib team.</h1><p>Send a message about account access, network feedback, or partnership opportunities.</p></section>
      <section className="info-content contact-layout"><aside className="contact-card"><h2>Support details</h2><p><b>Email</b><br />support@rakib.example</p><p><b>Phone</b><br />+975 17 000 000</p><p><b>Office hours</b><br />Monday–Friday, 9:00 AM–5:00 PM</p></aside><form className="contact-form" onSubmit={submit}><label>Name<input name="name" minLength={2} maxLength={60} required placeholder="Your name" /></label><label>Email<input name="email" type="email" required placeholder="you@example.com" /></label><label className="full">Topic<select name="topic"><option>Account support</option><option>Schedule feedback</option><option>Outage reporting</option><option>Partnership</option></select></label><label className="full">Message<textarea name="message" minLength={10} maxLength={2000} required placeholder="Describe how we can help" /></label>{sent && <p className="form-notice" role="status" style={{gridColumn:"1/-1"}}>Your message was sent successfully.</p>}{error&&<p className="form-error" role="alert" style={{gridColumn:"1/-1"}}>{error}</p>}<button className="button button-dark" disabled={loading} type="submit">{loading?"Sending…":"Send message"}</button></form></section>
    </main>
  );
}
