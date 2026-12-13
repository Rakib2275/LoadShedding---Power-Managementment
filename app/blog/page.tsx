import Link from "next/link";

const posts=[
  {id:"planning-checklist",category:"PLANNING",title:"How to prepare for a scheduled supply interruption",summary:"A simple checklist for homes and small businesses.",read:"4 MIN"},
  {id:"network-basics",category:"NETWORK",title:"Understanding areas, feeders, and substations",summary:"Learn how the service network is organized and connected.",read:"6 MIN"},
  {id:"outage-safety",category:"SAFETY",title:"What to do when an outage happens",summary:"Safety-first steps while work restores supply.",read:"5 MIN"},
];
export default function BlogPage(){
 return <main className="public-page info-page"><header className="public-header info-header"><Link className="brand" href="/"><span className="brand-mark">R</span>Rakib</Link><nav><Link href="/explore">Explore</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link className="button button-dark" href="/login">Log in</Link></nav></header><section className="info-hero"><span className="eyebrow">FIELD NOTES</span><h1>Practical ideas for better planning.</h1><p>Clear guides for understanding service coverage and preparing for everyday interruptions.</p></section><section className="info-content blog-list">{posts.map(post=><article key={post.id}><span>{post.category} · {post.read}</span><h2>{post.title}</h2><p>{post.summary}</p><Link className="text-link" href={`/blog/${post.id}`}>Read article →</Link></article>)}</section></main>;
}
