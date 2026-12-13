"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

type AreaDetails = {
  id:string; name:string; code:string; updatedAt:string;
  feeder?: { name:string; code:string; substation?: { name:string; code:string; zone?: { name:string; code:string } } };
};

export default function AreaDetailsPage() {
  const params = useParams<{id:string}>();
  const [area,setArea]=useState<AreaDetails|null>(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  useEffect(()=>{
    let cancelled=false;
    async function loadArea(){
      try {
        const response=await apiRequest<AreaDetails>(`/api/v1/area/${params.id}`);
        if(!cancelled)setArea(response.data);
      } catch(requestError){
        if(!cancelled)setError(requestError instanceof Error?requestError.message:"Area not found.");
      } finally {
        if(!cancelled)setLoading(false);
      }
    }
    void loadArea();
    return ()=>{cancelled=true};
  },[params.id]);
  if(loading)return <main className="public-page"><header className="public-header"><b>Rakib</b></header><section className="detail-hero"><div className="skeleton-card" /><div><h1>Loading area…</h1></div></section></main>;
  if(!area)return <main className="public-page"><header className="public-header"><Link className="brand" href="/"><span className="brand-mark">R</span>Rakib</Link></header><section className="detail-hero"><div><h1>Area unavailable</h1><p className="form-error" role="alert">{error}</p><Link className="button button-dark" href="/explore">Back to explore</Link></div></section></main>;
  const zone=area.feeder?.substation?.zone?.name||"Network";
  return (
    <main className="public-page">
      <header className="public-header"><Link className="brand" href="/"><span className="brand-mark">R</span>Rakib</Link><nav><Link href="/explore">All areas</Link><Link href="/login">Log in</Link></nav></header>
      <section className="detail-hero"><div className="detail-media"><span>⚡</span></div><div><span className="eyebrow">{zone} ZONE · {area.code}</span><h1>{area.name}</h1><p className="detail-status"><b>● Published area</b><span>Updated {new Date(area.updatedAt).toLocaleDateString()}</span></p><div className="hero-actions"><Link className="button button-dark" href="/login">Follow this area</Link><Link className="button button-light" href="/explore">Back to explore</Link></div></div></section>
      <section className="detail-section"><div><span className="eyebrow">OVERVIEW</span><h2>About this service area</h2></div><p>This published service area is connected to the network coverage record and can be used to view operator-maintained schedules and outage information.</p></section>
      <section className="detail-section"><div><span className="eyebrow">KEY INFORMATION</span><h2>Coverage specifications</h2></div><dl className="spec-grid"><div><dt>Area code</dt><dd>{area.code}</dd></div><div><dt>Zone</dt><dd>{zone}</dd></div><div><dt>Feeder</dt><dd>{area.feeder?.name || "Not assigned"}</dd></div><div><dt>Substation</dt><dd>{area.feeder?.substation?.name || "Not assigned"}</dd></div></dl></section>
      <section className="detail-section"><div><span className="eyebrow">REVIEWS</span><h2>Recent feedback</h2></div><div className="review-list"><article><b>No published reviews yet</b><p>Community ratings have not been submitted for this area.</p></article></div></section>
      <section className="detail-section"><div><span className="eyebrow">RELATED ITEMS</span><h2>Continue exploring</h2></div><div className="related-grid"><Link href="/explore"><b>All service areas</b><span>Search and filter network coverage</span></Link><Link href="/schedules"><b>Load schedules</b><span>Review published operating windows</span></Link></div></section>
    </main>
  );
}
