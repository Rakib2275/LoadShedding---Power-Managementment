"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "@/lib/api";

type ExploreArea = {
  id:string;
  name:string;
  code:string;
  feeder?: {
    name?: string;
    code?: string;
    substation?: {
      zone?: { name:string };
    };
  };
  updatedAt:string;
};

export default function ExplorePage() {
  const [loading, setLoading] = useState(true);
  const [error,setError]=useState("");
  const [areas,setAreas]=useState<ExploreArea[]>([]);
  const [search, setSearch] = useState("");
  const [zone, setZone] = useState("");
  const [feeder, setFeeder] = useState("");
  const [sort, setSort] = useState("name");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled=false;
    async function loadAreas(){
      setLoading(true);
      setError("");
      try {
        const response=await apiRequest<{data:ExploreArea[];meta:{total:number}}>(
          "/api/v1/area?page=1&limit=100&sortBy=name&sortOrder=asc"
        );
        if(!cancelled)setAreas(response.data.data);
      } catch(requestError){
        if(!cancelled)setError(requestError instanceof Error?requestError.message:"Unable to load service areas.");
      } finally {
        if(!cancelled)setLoading(false);
      }
    }
    void loadAreas();
    return ()=>{cancelled=true};
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = areas.filter((area) => {
      const areaZone=area.feeder?.substation?.zone?.name||"Network";
      return (!query || `${area.name} ${area.code}`.toLowerCase().includes(query)) &&
      (!zone || areaZone === zone) &&
      (!feeder || area.feeder?.name === feeder);
    });
    if (sort === "recent") return [...result].sort((a,b) => new Date(b.updatedAt).getTime()-new Date(a.updatedAt).getTime());
    return [...result].sort((a,b) => a.name.localeCompare(b.name));
  }, [areas, search, zone, feeder, sort]);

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
          <label>Feeder<select value={feeder} onChange={(event) => {setFeeder(event.target.value); setPage(1);}}><option value="">All feeders</option>{Array.from(new Set(areas.map((area) => area.feeder?.name).filter((name): name is string => Boolean(name)))).map((name) => <option key={name}>{name}</option>)}</select></label>
          <button className="button button-light" onClick={() => {setSearch("");setZone("");setFeeder("");setPage(1);}} type="button">Clear filters</button>
        </aside>
        <div className="explore-results">
          <div className="explore-toolbar"><span>{filtered.length} areas found</span><label>Sort<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="name">Name A–Z</option><option value="recent">Recently updated</option></select></label></div>
          {error && <p className="workspace-message workspace-error" role="alert">{error}</p>}
          {loading ? <div className="public-card-grid">{[1,2,3,4].map((item) => <div className="skeleton-card" key={item}><div /><div /><div /></div>)}</div> :
          visible.length ? <div className="public-card-grid">{visible.map((area) => <article className="public-card" key={area.id}><div className="public-card-image"><span>⚡</span><b>Published area</b></div><div className="public-card-body"><div className="public-card-title"><h3>{area.name}</h3><span>{area.feeder?.code || "Network"}</span></div><p>{area.feeder?.substation?.zone?.name ? `Service coverage in ${area.feeder.substation.zone.name} zone.` : "Operational service coverage published by the network."}</p><div className="public-card-meta"><span>⌖ {area.code}</span><span>{new Date(area.updatedAt).toLocaleDateString()}</span></div><Link className="button button-light public-card-button" href={`/explore/${area.id}`}>View details</Link></div></article>)}</div> :
          <div className="public-empty"><h2>No matching areas</h2><p>Try removing one or more filters.</p></div>}
          <div className="pagination"><button disabled={currentPage===1} onClick={() => setPage((value) => value-1)} type="button">← Previous</button><span>Page {currentPage} of {pages}</span><button disabled={currentPage===pages} onClick={() => setPage((value) => value+1)} type="button">Next →</button></div>
        </div>
      </section>
      <button className="ai-fab" type="button" onClick={() => document.querySelector("#area-assistant")?.scrollIntoView({behavior:"smooth"})}>AI</button>
      <section className="area-assistant" id="area-assistant"><div><span className="eyebrow">AREA ASSISTANT</span><h2>Which area should I watch?</h2></div><p>Choose a zone and rating above. The assistant prioritizes live schedules and well-reviewed coverage.</p></section>
    </main>
  );
}
