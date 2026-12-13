"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const areas = [
  { id:"thimphu-north", name:"Thimphu North", code:"TN-01", zone:"North", status:"Schedule live", rating:4.8, price:0, image:"🏔️", date:"Today" },
  { id:"paro-valley", name:"Paro Valley", code:"PV-04", zone:"West", status:"2 upcoming", rating:4.6, price:0, image:"🌿", date:"Today" },
  { id:"phuentsholing", name:"Phuentsholing", code:"PL-02", zone:"South", status:"Stable", rating:4.7, price:0, image:"⚡", date:"Yesterday" },
  { id:"mongar-central", name:"Mongar Central", code:"MC-07", zone:"East", status:"Schedule live", rating:4.5, price:0, image:"☀️", date:"Today" },
  { id:"punakha-river", name:"Punakha River", code:"PK-03", zone:"West", status:"Notice posted", rating:4.4, price:0, image:"🌊", date:"2 days ago" },
  { id:"bumthang-town", name:"Bumthang Town", code:"BT-05", zone:"Central", status:"Stable", rating:4.9, price:0, image:"🏡", date:"Yesterday" },
  { id:"trashigang-east", name:"Trashigang East", code:"TE-08", zone:"East", status:"2 upcoming", rating:4.3, price:0, image:"⛰️", date:"Today" },
  { id:"samtse-market", name:"Samtse Market", code:"SM-06", zone:"South", status:"Schedule live", rating:4.6, price:0, image:"🏬", date:"Today" },
];

export default function ExplorePage() {
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [zone, setZone] = useState("");
  const [rating, setRating] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("name");
  const [page, setPage] = useState(1);

  useEffect(() => { const timer = window.setTimeout(() => setLoading(false), 550); return () => window.clearTimeout(timer); }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = areas.filter((area) =>
      (!query || `${area.name} ${area.code}`.toLowerCase().includes(query)) &&
      (!zone || area.zone === zone) &&
      (!rating || area.rating >= Number(rating)) &&
      (!status || area.status === status)
    );
    if (sort === "rating") return [...result].sort((a,b) => b.rating-a.rating);
    if (sort === "recent") return [...result].sort((a,b) => (a.date === "Today" ? -1 : 1));
    return [...result].sort((a,b) => a.name.localeCompare(b.name));
  }, [search, zone, rating, status, sort]);

  const pageSize = 4;
  const pages = Math.max(1, Math.ceil(filtered.length/pageSize));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice((currentPage-1)*pageSize, currentPage*pageSize);
  const suggestions = search ? areas.filter((area) => `${area.name} ${area.code}`.toLowerCase().includes(search.toLowerCase())).slice(0,4) : [];

  return (
    <main className="public-page">
      <header className="public-header"><Link className="brand" href="/"><span className="brand-mark">R</span>Rakib</Link><nav><Link href="/about">About</Link><Link href="/blog">Blog</Link><Link href="/login">Log in</Link><Link className="button button-dark" href="/register">Create account</Link></nav></header>
      <section className="public-hero"><span className="eyebrow">SERVICE DIRECTORY</span><h1>Explore your coverage</h1><p>Search areas, compare service status, and open a detailed view.</p></section>
      <section className="explore-layout">
        <aside className="explore-filters">
          <h2>Filters</h2>
          <label>Search area<input value={search} onChange={(event) => {setSearch(event.target.value); setPage(1);}} placeholder="Name or area code" /></label>
          {suggestions.length > 0 && search && <div className="search-suggestions">{suggestions.map((area) => <button key={area.id} onClick={() => {setSearch(area.name); setPage(1);}} type="button"><b>{area.name}</b><span>{area.code}</span></button>)}</div>}
          <label>Zone<select value={zone} onChange={(event) => {setZone(event.target.value); setPage(1);}}><option value="">All zones</option>{["North","West","South","East","Central"].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Minimum rating<select value={rating} onChange={(event) => {setRating(event.target.value); setPage(1);}}><option value="">Any rating</option><option value="4.5">4.5 and up</option><option value="4.7">4.7 and up</option></select></label>
          <label>Status<select value={status} onChange={(event) => {setStatus(event.target.value); setPage(1);}}><option value="">Any status</option>{["Schedule live","2 upcoming","Stable","Notice posted"].map((item) => <option key={item}>{item}</option>)}</select></label>
          <button className="button button-light" onClick={() => {setSearch("");setZone("");setRating("");setStatus("");setPage(1);}} type="button">Clear filters</button>
        </aside>
        <div className="explore-results">
          <div className="explore-toolbar"><span>{filtered.length} areas found</span><label>Sort<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="name">Name A–Z</option><option value="rating">Highest rating</option><option value="recent">Recently updated</option></select></label></div>
          {loading ? <div className="public-card-grid">{[1,2,3,4].map((item) => <div className="skeleton-card" key={item}><div /><div /><div /></div>)}</div> :
          visible.length ? <div className="public-card-grid">{visible.map((area) => <article className="public-card" key={area.id}><div className="public-card-image"><span>{area.image}</span><b>{area.status}</b></div><div className="public-card-body"><div className="public-card-title"><h3>{area.name}</h3><span>★ {area.rating}</span></div><p>Operational coverage for {area.zone} zone with verified schedule updates.</p><div className="public-card-meta"><span>⌖ {area.code}</span><span>{area.date}</span></div><Link className="button button-light public-card-button" href={`/explore/${area.id}`}>View details</Link></div></article>)}</div> :
          <div className="public-empty"><h2>No matching areas</h2><p>Try removing one or more filters.</p></div>}
          <div className="pagination"><button disabled={currentPage===1} onClick={() => setPage((value) => value-1)} type="button">← Previous</button><span>Page {currentPage} of {pages}</span><button disabled={currentPage===pages} onClick={() => setPage((value) => value+1)} type="button">Next →</button></div>
        </div>
      </section>
      <button className="ai-fab" type="button" onClick={() => document.querySelector("#area-assistant")?.scrollIntoView({behavior:"smooth"})}>AI</button>
      <section className="area-assistant" id="area-assistant"><div><span className="eyebrow">AREA ASSISTANT</span><h2>Which area should I watch?</h2></div><p>Choose a zone and rating above. The assistant prioritizes live schedules and well-reviewed coverage.</p></section>
    </main>
  );
}
