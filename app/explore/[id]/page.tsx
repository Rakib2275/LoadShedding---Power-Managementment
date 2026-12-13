"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

const areas: Record<string, {name:string;code:string;zone:string;status:string;rating:string;image:string;description:string}> = {
  "thimphu-north":{name:"Thimphu North",code:"TN-01",zone:"North",status:"Schedule live",rating:"4.8",image:"🏔️",description:"Thimphu North is supported through the northern distribution network, with scheduled updates for residential and commercial locations."},
  "paro-valley":{name:"Paro Valley",code:"PV-04",zone:"West",status:"2 upcoming",rating:"4.6",image:"🌿",description:"Paro Valley coverage includes the central service feeder and nearby community connections."},
  "phuentsholing":{name:"Phuentsholing",code:"PL-02",zone:"South",status:"Stable",rating:"4.7",image:"⚡",description:"Phuentsholing coverage provides public schedule and outage information for the southern market and residential areas."},
  "mongar-central":{name:"Mongar Central",code:"MC-07",zone:"East",status:"Schedule live",rating:"4.5",image:"☀️",description:"Mongar Central brings town and surrounding feeder information into one clear operating view."},
};

export default function AreaDetailsPage() {
  const params = useParams<{id:string}>();
  const area = areas[params.id] || {name:"Service area",code:"N/A",zone:"Network",status:"Available",rating:"4.5",image:"⚡",description:"Operational information for this service area is available through the Rakib network."};
  return (
    <main className="public-page">
      <header className="public-header"><Link className="brand" href="/"><span className="brand-mark">R</span>Rakib</Link><nav><Link href="/explore">All areas</Link><Link href="/login">Log in</Link></nav></header>
      <section className="detail-hero"><div className="detail-media"><span>{area.image}</span></div><div><span className="eyebrow">{area.zone} ZONE · {area.code}</span><h1>{area.name}</h1><p className="detail-status"><b>● {area.status}</b><span>★ {area.rating} community rating</span></p><div className="hero-actions"><Link className="button button-dark" href="/login">Follow this area</Link><Link className="button button-light" href="/explore">Back to explore</Link></div></div></section>
      <section className="detail-section"><div><span className="eyebrow">OVERVIEW</span><h2>About this service area</h2></div><p>{area.description}</p></section>
      <section className="detail-section"><div><span className="eyebrow">KEY INFORMATION</span><h2>Coverage specifications</h2></div><dl className="spec-grid"><div><dt>Area code</dt><dd>{area.code}</dd></div><div><dt>Zone</dt><dd>{area.zone}</dd></div><div><dt>Update status</dt><dd>{area.status}</dd></div><div><dt>Community rating</dt><dd>{area.rating} / 5</dd></div></dl></section>
      <section className="detail-section"><div><span className="eyebrow">REVIEWS</span><h2>Recent feedback</h2></div><div className="review-list"><article><b>Helpful schedule information</b><p>“The published windows are clear and easy to plan around.”</p><span>Verified community member · ★ 5</span></article><article><b>Easy to find updates</b><p>“Outage status and restoration progress are straightforward to follow.”</p><span>Verified community member · ★ 4</span></article></div></section>
      <section className="detail-section"><div><span className="eyebrow">RELATED AREAS</span><h2>Nearby coverage</h2></div><div className="related-grid"><Link href="/explore/paro-valley"><b>Paro Valley</b><span>PV-04 · West</span></Link><Link href="/explore/phuentsholing"><b>Phuentsholing</b><span>PL-02 · South</span></Link></div></section>
    </main>
  );
}
