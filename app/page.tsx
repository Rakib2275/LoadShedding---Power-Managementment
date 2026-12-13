"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { clearAccessToken, getAccessToken } from "@/lib/session";
import { ProfileImageControl } from "./components/profile-image-control";
import { AdminSidebar } from "./components/admin-sidebar";
import { OperationsWorkspace } from "./operations";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  imageUrl?: string;
};

type Schedule = {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  area: {
    id: string;
    name: string;
    code: string;
    feeder?: {
      name: string;
      substation?: { name: string; zone?: { name: string } };
    };
  };
};

type Area = {
  id: string;
  name: string;
  code: string;
  feeder?: {
    id: string;
    name: string;
    code: string;
    substation?: {
      id: string;
      name: string;
      code: string;
      zone?: { id: string; name: string; code: string };
    };
  };
};
type PaginatedData<T> = { data: T[]; meta: { total: number } };

type AdminStats = {
  users: {
    total: number;
    customers: number;
    operators: number;
    admins: number;
  };
  infrastructure: { areas: number; schedules: number };
  outages: { total: number; active: number; completed: number };
  payments: {
    total: number;
    successful: number;
    successfulAmount: number;
  };
};

type DashboardData = {
  user: User;
  schedules: Schedule[];
  areas: Area[];
  adminStats: AdminStats | null;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

function formatTime(value: string) {
  return new Intl.DateTimeFormat("en", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function AdminDashboard({
  data,
  onLogout,
  onImageUploaded,
}: {
  data: DashboardData;
  onLogout: () => void;
  onImageUploaded: (imageUrl: string) => void;
}) {
  const stats = data.adminStats;
  if (!stats) return null;

  const recentSchedules = [...data.schedules]
    .sort(
      (a, b) =>
        new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
    )
    .slice(0, 5);

  return (
    <main className="dashboard-shell admin-dashboard">
      <header className="site-header dashboard-header">
        <Link className="brand" href="/" aria-label="Rakib home">
          <span className="brand-mark">R</span>
          Rakib
        </Link>
        <div className="header-user">
          <span className="admin-role-badge">
            {data.user.role === "SUPER_ADMIN" ? "SUPER ADMIN" : "ADMIN"}
          </span>
          <ProfileImageControl imageUrl={data.user.imageUrl} name={data.user.name} onImageUploaded={onImageUploaded} />
          <span className="header-user-name">{data.user.name}</span>
          <button className="text-button" onClick={onLogout}>
            Sign out
          </button>
        </div>
      </header>

      <div className="admin-workspace-layout">
        <AdminSidebar />
      <section className="dashboard-content admin-dashboard-content">
        <div className="dashboard-welcome">
          <div>
            <span className="eyebrow">SYSTEM OVERVIEW</span>
            <h1>Welcome back, {data.user.name.split(" ")[0]}.</h1>
            <p>Monitor users, infrastructure, outages, and payments.</p>
          </div>
          <div className="live-pill"><span /> Live platform data</div>
        </div>

        <div className="stats-grid admin-stats-grid">
          <article className="stat-card">
            <span className="stat-icon green">♙</span>
            <span className="stat-label">Total users</span>
            <strong>{stats.users.total}</strong>
            <span className="stat-foot">
              {stats.users.customers} customers · {stats.users.operators} operators
            </span>
          </article>
          <article className="stat-card">
            <span className="stat-icon amber">⌖</span>
            <span className="stat-label">Service areas</span>
            <strong>{stats.infrastructure.areas}</strong>
            <span className="stat-foot">areas in the network</span>
          </article>
          <article className="stat-card">
            <span className="stat-icon blue">◷</span>
            <span className="stat-label">Load schedules</span>
            <strong>{stats.infrastructure.schedules}</strong>
            <span className="stat-foot">published schedules</span>
          </article>
          <article className="stat-card">
            <span className="stat-icon amber">ϟ</span>
            <span className="stat-label">Active outages</span>
            <strong>{stats.outages.active}</strong>
            <span className="stat-foot">{stats.outages.total} reports total</span>
          </article>
          <article className="stat-card">
            <span className="stat-icon green">✓</span>
            <span className="stat-label">Resolved outages</span>
            <strong>{stats.outages.completed}</strong>
            <span className="stat-foot">restored or closed</span>
          </article>
          <article className="stat-card">
            <span className="stat-icon blue">৳</span>
            <span className="stat-label">Successful payments</span>
            <strong>{stats.payments.successful}</strong>
            <span className="stat-foot">
              ৳{stats.payments.successfulAmount.toLocaleString()} collected
            </span>
          </article>
        </div>

        <div className="dashboard-columns admin-dashboard-columns">
          <section className="panel schedule-panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">NETWORK ACTIVITY</span>
                <h2>Upcoming schedules</h2>
              </div>
              <span className="panel-count">{stats.infrastructure.schedules} total</span>
            </div>
            {recentSchedules.length ? (
              <div className="schedule-list">
                {recentSchedules.map((schedule) => (
                  <article className="schedule-row" key={schedule.id}>
                    <div className="schedule-date">
                      <span>{formatDate(schedule.startTime).split(",")[0]}</span>
                      <strong>{new Date(schedule.startTime).getDate()}</strong>
                      <span>
                        {new Intl.DateTimeFormat("en", { month: "short" }).format(
                          new Date(schedule.startTime),
                        )}
                      </span>
                    </div>
                    <div className="schedule-info">
                      <h3>{schedule.title}</h3>
                      <p>{schedule.area.name} <span>·</span> {schedule.area.code}</p>
                    </div>
                    <div className="schedule-time">
                      <strong>{formatTime(schedule.startTime)}</strong>
                      <span>to {formatTime(schedule.endTime)}</span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-icon">◷</span>
                <h3>No schedules yet</h3>
                <p>Published load schedules will appear here.</p>
              </div>
            )}
          </section>

          <section className="panel areas-panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">NETWORK COVERAGE</span>
                <h2>Service areas</h2>
              </div>
              <span className="panel-count">{stats.infrastructure.areas} total</span>
            </div>
            {data.areas.length ? (
              <ul className="area-list">
                {data.areas.slice(0, 8).map((area) => (
                  <li key={area.id}>
                    <span className="area-pin">⌖</span>
                    <span>{area.name}</span>
                    <span className="area-code">{area.code}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-state compact-empty">
                <p>No service areas are available yet.</p>
              </div>
            )}
          </section>
        </div>
        <p className="dashboard-note">Platform statistics are provided by the service backend.</p>
        <OperationsWorkspace user={data.user} areas={data.areas} schedules={data.schedules} />
      </section>
      </div>
    </main>
  );
}

function Dashboard({ data, onLogout, onImageUploaded }: { data: DashboardData; onLogout: () => void; onImageUploaded: (imageUrl: string) => void }) {
  const upcoming = data.schedules
    .filter((schedule) => new Date(schedule.endTime).getTime() >= Date.now())
    .sort(
      (a, b) =>
        new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
    );

  return (
    <main className="dashboard-shell">
      <header className="site-header dashboard-header">
        <Link className="brand" href="/" aria-label="Rakib home">
          <span className="brand-mark">R</span>
          Rakib
        </Link>
        <nav className="dashboard-nav" aria-label="Main navigation">
          <Link href="/">Overview</Link>
          <Link href="/schedules">Schedules</Link>
          <Link href="/schedules-areas">By area</Link>
          <Link href="/areas">Service areas</Link>
          <Link href="/outage">Outages</Link>
          <Link href="/substation">Substations</Link>
          <Link href="/feeder">Feeders</Link>
          {data.user.role !== "OPERATOR" && <Link href="/payments">Payments</Link>}
          {["ADMIN", "SUPER_ADMIN"].includes(data.user.role) && <Link href="/zone">Zones</Link>}
          {["ADMIN", "SUPER_ADMIN"].includes(data.user.role) && <Link href="/admin">Admin</Link>}
        </nav>
        <div className="header-user">
          <ProfileImageControl imageUrl={data.user.imageUrl} name={data.user.name} onImageUploaded={onImageUploaded} />
          <span className="header-user-name">{data.user.name}</span>
          <button className="text-button" onClick={onLogout}>
            Sign out
          </button>
        </div>
      </header>
      <section className="dashboard-content">
        <div className="dashboard-welcome">
          <div>
            <span className="eyebrow">
              {data.user.role === "CUSTOMER" ? "YOUR CUSTOMER DASHBOARD" : "YOUR SERVICE DASHBOARD"}
            </span>
            <h1>Good to see you, {data.user.name.split(" ")[0]}.</h1>
            <p>Here’s what’s happening across your service areas.</p>
          </div>
          <div className="live-pill"><span /> Live service information</div>
        </div>

        <div className="stats-grid">
          <article className="stat-card">
            <span className="stat-icon amber">◷</span>
            <span className="stat-label">Upcoming schedules</span>
            <strong>{upcoming.length}</strong>
            <span className="stat-foot">in the current schedule feed</span>
          </article>
          <article className="stat-card">
            <span className="stat-icon green">⌖</span>
            <span className="stat-label">Service areas</span>
            <strong>{data.areas.length}</strong>
            <span className="stat-foot">areas available to explore</span>
          </article>
          <article className="stat-card featured-stat">
            <span className="stat-icon blue">↗</span>
            <span className="stat-label">Your account</span>
            <strong className="account-status">Active</strong>
            <span className="stat-foot">{data.user.email}</span>
          </article>
        </div>

        <div className="dashboard-columns">
          <section className="panel schedule-panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">STAY ONE STEP AHEAD</span>
                <h2>Load schedules</h2>
              </div>
              <span className="panel-count">{upcoming.length} upcoming</span>
            </div>
            {upcoming.length ? (
              <div className="schedule-list">
                {upcoming.map((schedule) => (
                  <article className="schedule-row" key={schedule.id}>
                    <div className="schedule-date">
                      <span>{formatDate(schedule.startTime).split(",")[0]}</span>
                      <strong>{new Date(schedule.startTime).getDate()}</strong>
                      <span>
                        {new Intl.DateTimeFormat("en", { month: "short" }).format(
                          new Date(schedule.startTime),
                        )}
                      </span>
                    </div>
                    <div className="schedule-info">
                      <h3>{schedule.title}</h3>
                      <p>
                        {schedule.area.name} <span>·</span> {schedule.area.code}
                      </p>
                      {schedule.area.feeder && (
                        <span className="schedule-location">
                          {schedule.area.feeder.name}
                          {schedule.area.feeder.substation
                            ? ` · ${schedule.area.feeder.substation.name}`
                            : ""}
                          {schedule.area.feeder.substation?.zone
                            ? ` · ${schedule.area.feeder.substation.zone.name}`
                            : ""}
                        </span>
                      )}
                    </div>
                    <div className="schedule-time">
                      <strong>{formatTime(schedule.startTime)}</strong>
                      <span>to {formatTime(schedule.endTime)}</span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-icon">◷</span>
                <h3>No upcoming schedules</h3>
                <p>There are no upcoming load schedules in the current feed.</p>
              </div>
            )}
          </section>

          <section className="panel areas-panel">
            <div className="panel-heading">
              <div>
                <span className="eyebrow">COVERAGE</span>
                <h2>Service areas</h2>
              </div>
              <span className="panel-count">{data.areas.length} areas</span>
            </div>
            {data.areas.length ? (
              <ul className="area-list">
                {data.areas.slice(0, 8).map((area) => (
                  <li key={area.id}>
                    <span className="area-pin">⌖</span>
                    <span>{area.name}</span>
                    <span className="area-code">{area.code}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-state compact-empty">
                <p>No service areas are available yet.</p>
              </div>
            )}
          </section>
        </div>
        <p className="dashboard-note">
          Schedule and area information is provided by your service operator.
        </p>
        <OperationsWorkspace user={data.user} areas={data.areas} schedules={data.schedules} />
      </section>
    </main>
  );
}

function LandingPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [slide, setSlide] = useState(0);
  const [subscribed, setSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");
  const [aiAnswer,setAiAnswer]=useState("Charge essential devices by 9:30 PM. Review the next published schedule before planning.");
  const heroSlides = [
    ["Stay ahead of", "the switch.", "Clear, timely load schedule updates for your area—so your day can keep moving."],
    ["Plan with", "confidence.", "Compare upcoming service windows and keep your household prepared."],
    ["Know before", "the outage.", "Follow verified updates from operators across your community."],
  ];
  const featuredAreas = [
    { id: "thimphu-north", name: "Thimphu North", code: "TN-01", status: "Schedule live", image: "🏔️", rating: "4.8", date: "Updated today" },
    { id: "paro-valley", name: "Paro Valley", code: "PV-04", status: "2 upcoming", image: "🌿", rating: "4.6", date: "Updated 1h ago" },
    { id: "phuentsholing", name: "Phuentsholing", code: "PL-02", status: "Stable", image: "⚡", rating: "4.7", date: "Updated 3h ago" },
    { id: "mongar-central", name: "Mongar Central", code: "MC-07", status: "Schedule live", image: "☀️", rating: "4.5", date: "Updated today" },
  ];

  return (
    <main className={darkMode ? "landing-shell dark-mode" : "landing-shell"}>
      <header className="site-header landing-header">
        <Link className="brand" href="/" aria-label="Rakib home">
          <span className="brand-mark">R</span>
          Rakib
        </Link>
        <nav className="landing-nav">
          <Link href="/explore">Explore</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">Insights</Link>
          <a href="#faq">Help</a>
          <button className="theme-toggle" onClick={() => setDarkMode((value) => !value)} type="button" aria-label="Toggle light and dark mode">
            {darkMode ? "☀" : "◐"}
          </button>
          <Link href="/login">Log in</Link>
          <Link className="button button-dark nav-cta" href="/register">
            Create account <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> POWER, WITH A PLAN</span>
          <h1>{heroSlides[slide][0]}<br />the <span>{heroSlides[slide][1]}</span></h1>
          <p className="hero-description">
            {heroSlides[slide][2]}
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/register">
              Get started <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-light" href="/login">I have an account</Link>
          </div>
          <div className="hero-slider" aria-label="Hero slides">
            {heroSlides.map((_, index) => (
              <button className={slide === index ? "active" : ""} onClick={() => setSlide(index)} aria-label={`Show hero slide ${index + 1}`} key={index} type="button" />
            ))}
          </div>
          <div className="hero-proof">
            <span className="proof-avatars"><i>R</i><i>M</i><i>A</i></span>
            <span>Helping communities stay in the know</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Illustration of a power schedule dashboard">
          <div className="sun-glow" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="power-line line-one" />
          <div className="power-line line-two" />
          <div className="tower tower-left"><i /><i /><i /><b /><em /></div>
          <div className="tower tower-right"><i /><i /><i /><b /><em /></div>
          <div className="hero-schedule-card">
            <div className="preview-top"><span className="preview-dot" /> SCHEDULE PREVIEW <span className="preview-live">LIVE</span></div>
            <div className="preview-area"><span className="preview-pin">⌖</span><span><b>Your area</b><small>Power schedule</small></span><span className="preview-chevron">↗</span></div>
            <div className="preview-divider" />
            <div className="preview-event"><span className="event-icon">ϟ</span><span><b>Plan around your day</b><small>Verified updates, all in one place</small></span></div>
            <div className="preview-chart"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="preview-chart-labels"><span>6 am</span><span>12 pm</span><span>6 pm</span><span>12 am</span></div>
          </div>
          <div className="floating-note"><span className="note-check">✓</span><span><b>Stay in the loop</b><small>Know what to expect</small></span></div>
          <div className="art-ground" />
        </div>
      </section>

      <section className="feature-strip" id="how-it-works">
        <div className="feature-intro">
          <span className="eyebrow">A LITTLE MORE CERTAINTY</span>
          <h2>Make room for what matters.</h2>
          <p>Useful power information, without the guesswork.</p>
        </div>
        <article className="feature-item">
          <span className="feature-icon icon-calendar">▦</span>
          <h3>Schedules at a glance</h3>
          <p>See upcoming load schedules for supported service areas.</p>
        </article>
        <article className="feature-item">
          <span className="feature-icon icon-pin">⌖</span>
          <h3>Find your area</h3>
          <p>Browse service locations and the areas around you.</p>
        </article>
        <article className="feature-item">
          <span className="feature-icon icon-bolt">ϟ</span>
          <h3>Updates you can use</h3>
          <p>Plan ahead with clear, operator-provided information.</p>
        </article>
      </section>

      <section className="landing-section area-directory" id="areas">
        <div className="section-heading">
          <div><span className="eyebrow">SERVICE DIRECTORY</span><h2>Coverage close to home</h2></div>
          <Link className="text-link" href="/explore">Explore all areas →</Link>
        </div>
        <div className="public-card-grid">
          {featuredAreas.map((area) => (
            <article className="public-card" key={area.id}>
              <div className="public-card-image" aria-hidden="true"><span>{area.image}</span><b>{area.status}</b></div>
              <div className="public-card-body">
                <div className="public-card-title"><h3>{area.name}</h3><span>★ {area.rating}</span></div>
                <p>Connected feeder coverage and verified operating updates for {area.code}.</p>
                <div className="public-card-meta"><span>⌖ {area.code}</span><span>{area.date}</span></div>
                <Link className="button button-light public-card-button" href={`/explore/${area.id}`}>View details</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section services-section" id="services">
        <div className="section-heading">
          <div><span className="eyebrow">EVERYDAY TOOLS</span><h2>One account. Better visibility.</h2></div>
        </div>
        <div className="service-grid">
          <article><span>01</span><h3>Schedule planning</h3><p>Review planned and recent supply windows in a clear timeline.</p></article>
          <article><span>02</span><h3>Area monitoring</h3><p>Follow the substations, feeders, and zones that serve your location.</p></article>
          <article><span>03</span><h3>Outage reporting</h3><p>Submit an interruption report and follow its progress to restoration.</p></article>
          <article><span>04</span><h3>Smart payments</h3><p>Start secure bKash checkout and keep your payment history together.</p></article>
        </div>
      </section>

      <section className="landing-section stats-section">
        <div><strong>24/7</strong><span>Service visibility</span></div>
        <div><strong>4</strong><span>Network levels</span></div>
        <div><strong>Live</strong><span>Schedule updates</span></div>
        <div><strong>2×</strong><span>AI planning assistance</span></div>
      </section>

      <section className="landing-section ai-section">
        <div className="ai-copy">
          <span className="eyebrow">RAKIB AI</span>
          <h2>A smarter way to prepare</h2>
          <p>Ask practical questions, summarize schedule risk, and get a recommended prep window based on published activity.</p>
          <ul><li>Natural-language schedule summaries</li><li>Personal preparation recommendations</li></ul>
          <Link className="button button-dark" href="/login">Try the smart assistant →</Link>
        </div>
        <div className="ai-demo">
          <div className="ai-question">“What should I prepare for tomorrow?”</div>
          <div className="ai-answer"><span className="brand-mark">R</span><p><b>Recommended prep window</b><br />{aiAnswer}</p></div>
          <div className="ai-chips">
            <button type="button" onClick={async()=>{try{const response=await apiRequest<{reply:string}>("/api/v1/ai/chat",{method:"POST",body:JSON.stringify({message:"What should I prepare for the next schedule?"})});setAiAnswer(response.data.reply);}catch(error){setAiAnswer(error instanceof Error?error.message:"The assistant is unavailable.");}}}>Charge devices</button>
            <button type="button" onClick={() => setAiAnswer("Reminder prepared: review your published schedule 30 minutes before the next window.")}>Save a reminder</button>
            <button type="button" onClick={()=>{window.location.href="/schedules"}}>View schedule</button>
          </div>
        </div>
      </section>

      <section className="landing-section highlights-section">
        <div className="highlight-feature"><span className="eyebrow">COMMUNITY TRUST</span><h2>Built around real operational information</h2><p>Rakib brings residents, operators, and administrators into a common view of the network.</p></div>
        <div className="highlight-list">
          <article><b>Verified sources</b><span>Operator-published schedules and incident updates</span></article>
          <article><b>Role-based access</b><span>Clear tools for customers, operators, and administrators</span></article>
          <article><b>Accessible everywhere</b><span>Responsive layouts and readable status feedback</span></article>
        </div>
      </section>

      <section className="landing-section testimonials-section">
        <div className="section-heading"><div><span className="eyebrow">COMMUNITY NOTES</span><h2>Useful on an ordinary day</h2></div></div>
        <div className="testimonial-grid">
          <blockquote><p>“I can check the schedule before planning evening work and avoid last-minute surprises.”</p><footer><b>Samira R.</b><span>Thimphu customer</span></footer></blockquote>
          <blockquote><p>“The area view makes it easy to see which feeder and zone belong to a service location.”</p><footer><b>Tashi D.</b><span>Network operator</span></footer></blockquote>
          <blockquote><p>“Outage status is easy to follow, from a first report through restoration.”</p><footer><b>Karma N.</b><span>Community administrator</span></footer></blockquote>
        </div>
      </section>

      <section className="landing-section blog-section">
        <div className="section-heading"><div><span className="eyebrow">FIELD NOTES</span><h2>Practical ideas for better planning</h2></div><Link className="text-link" href="/blog">View all articles →</Link></div>
        <div className="blog-grid">
          <article><span>PLANNING · 4 MIN</span><h3>How to prepare for a scheduled supply interruption</h3><p>A simple checklist for homes and small businesses.</p><Link href="/blog/planning-checklist">Read article →</Link></article>
          <article><span>NETWORK · 6 MIN</span><h3>Understanding areas, feeders, and substations</h3><p>Learn how the service network is organized.</p><Link href="/blog/network-basics">Read article →</Link></article>
          <article><span>SAFETY · 5 MIN</span><h3>What to do when an outage happens</h3><p>Safety-first steps while work restores supply.</p><Link href="/blog/outage-safety">Read article →</Link></article>
        </div>
      </section>

      <section className="landing-section faq-section" id="faq">
        <div><span className="eyebrow">COMMON QUESTIONS</span><h2>Answers before you go</h2></div>
        <div className="faq-list">
          <details open><summary>How do I find my service area?</summary><p>Open Explore, search by name or code, then use the area details page to review coverage.</p></details>
          <details><summary>Are schedules updated automatically?</summary><p>Schedules are published and maintained by authorized operators and administrators.</p></details>
          <details><summary>Can I report an outage?</summary><p>Yes. Customers can sign in and submit a report from the Outages workspace.</p></details>
          <details><summary>Is a payment required to use Rakib?</summary><p>Schedule and outage information is available through the account dashboard. Payment tools are used only for billing features.</p></details>
        </div>
      </section>

      <section className="newsletter-section">
        <div><span className="eyebrow">NETWORK UPDATES</span><h2>Get a useful weekly briefing</h2></div>
        <form onSubmit={async (event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const email = String(new FormData(form).get("email") || "");
          setNewsletterError("");
          try {
            await apiRequest<{email:string;subscribed:boolean}>("/api/v1/newsletter/subscribe",{method:"POST",body:JSON.stringify({email})});
            setSubscribed(true);
            form.reset();
          } catch (requestError) {
            setNewsletterError(requestError instanceof Error ? requestError.message : "Unable to subscribe.");
          }
        }}>
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" type="email" required placeholder="you@example.com" />
          <button className="button button-dark" type="submit">{subscribed ? "Subscribed ✓" : "Subscribe"}</button>
        </form>
        {newsletterError && <p className="form-error" role="alert">{newsletterError}</p>}
      </section>

      <section className="landing-cta">
        <div><span className="eyebrow">START WITH YOUR AREA</span><h2>Make the next interruption less disruptive.</h2></div>
        <div className="hero-actions"><Link className="button button-dark" href="/register">Create account →</Link><Link className="button button-light" href="/explore">Browse areas</Link></div>
      </section>

      <footer className="landing-footer">
        <div className="footer-brand-column"><Link className="brand footer-brand" href="/"><span className="brand-mark">R</span>Rakib</Link><p>Clearer days start with better information.</p></div>
        <div className="footer-links"><b>Explore</b><Link href="/explore">Service areas</Link><Link href="/schedules">Schedules</Link><Link href="/outage">Outages</Link></div>
        <div className="footer-links"><b>Company</b><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/blog">Blog</Link></div>
        <div className="footer-links"><b>Support</b><Link href="/help">Help center</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Rakib</span><div><a href="https://facebook.com" aria-label="Facebook">f</a><a href="https://linkedin.com" aria-label="LinkedIn">in</a><a href="mailto:hello@rakib.example" aria-label="Email">@</a></div></div>
      </footer>
      <footer className="landing-footer">
        <Link className="brand footer-brand" href="/"><span className="brand-mark">R</span>Rakib</Link>
        <span>Clearer days start with better information.</span>
        <span>© {new Date().getFullYear()} Rakib</span>
      </footer>
    </main>
  );
}

export default function HomePage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      setLoading(false);
      return;
    }

    async function loadDashboard(accessToken: string) {
      try {
        const [profile, schedulesResponse, areasResponse] = await Promise.all([
          apiRequest<User>("/api/v1/auth/me", {}, accessToken),
          apiRequest<PaginatedData<Schedule>>(
            "/api/v1/schedule?limit=100&sortBy=startTime&sortOrder=asc",
            {},
            accessToken,
          ),
          apiRequest<PaginatedData<Area>>(
            "/api/v1/area?limit=100&sortBy=name&sortOrder=asc",
            {},
            accessToken,
          ),
        ]);
        const isAdmin = ["ADMIN", "SUPER_ADMIN"].includes(profile.data.role);
        const adminStatsResponse = isAdmin
          ? await apiRequest<AdminStats>("/api/v1/admin/dashboard-stats", {}, accessToken)
          : null;
        setData({
          user: profile.data,
          schedules: schedulesResponse.data.data,
          areas: areasResponse.data.data,
          adminStats: adminStatsResponse?.data ?? null,
        });
      } catch (requestError) {
        clearAccessToken();
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load your dashboard.",
        );
      } finally {
        setLoading(false);
      }
    }

    void loadDashboard(token);
  }, []);

  function logout() {
    clearAccessToken();
    setData(null);
  }

  function updateProfileImage(imageUrl: string) {
    setData((current) => current ? {
      ...current,
      user: { ...current.user, imageUrl },
    } : current);
  }

  if (loading) {
    return (
      <main className="loading-screen">
        <span className="brand-mark">R</span>
        <span>Getting your dashboard ready…</span>
      </main>
    );
  }

  if (data) {
    if (["ADMIN", "SUPER_ADMIN"].includes(data.user.role)) {
      return <AdminDashboard data={data} onLogout={logout} onImageUploaded={updateProfileImage} />;
    }
    return <Dashboard data={data} onLogout={logout} onImageUploaded={updateProfileImage} />;
  }

  return (
    <>
      {error && (
        <div className="notice-bar" role="status">
          {error} Please log in again.
          <Link href="/login">Log in</Link>
        </div>
      )}
      <LandingPage />
    </>
  );
}
