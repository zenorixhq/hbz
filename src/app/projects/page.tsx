'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getStoredProjects } from '@/lib/store';

export default function ProjectsArchivePage() {
  const router = useRouter();
  const [projects, setProjects] = useState<any[]>([]);
  const [view, setView] = useState<'grid' | 'list' | 'map'>('grid');
  const [filterOpen, setFilterOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [architectFilter, setArchitectFilter] = useState('All');

  useEffect(() => {
    setProjects(getStoredProjects());
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const locations = ['All', 'Mayanad', 'Velliparamb', 'Nadapuram', 'Thiruvannur', 'Kannur'];
  const architects = ['All', 'Jk Architects', 'Space Define', 'Zenstudio'];

  const filtered = projects.filter((p) => {
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      (p.client || '').toLowerCase().includes(q) ||
      (p.title || '').toLowerCase().includes(q) ||
      (p.location || '').toLowerCase().includes(q) ||
      (p.architect || '').toLowerCase().includes(q) ||
      (p.area || '').toLowerCase().includes(q);

    const matchesLoc =
      locationFilter === 'All' ||
      (p.location || '').toLowerCase().includes(locationFilter.toLowerCase());

    const matchesArch =
      architectFilter === 'All' ||
      (p.architect || '').toLowerCase().includes(architectFilter.toLowerCase());

    return matchesSearch && matchesLoc && matchesArch;
  });

  const citySummary = [
    { city: 'Mayanad, Calicut', count: '3,300 Sqft', sub: 'Client: Joonaith • Jk Architects Calicut', id: 'p1' },
    { city: 'Velliparamb, Calicut', count: '4,300 Sqft', sub: 'Client: Namsheel • Space Define Architects', id: 'p2' },
    { city: 'Nadapuram, Calicut', count: '9,000 Sqft', sub: 'Client: Hamsa Ali • Zenstudio Architecture Calicut', id: 'p3' },
    { city: 'Thiruvannur, Calicut', count: '2,800 Sqft', sub: 'Client: Afsal • Zenstudio Architecture Calicut', id: 'p4' },
    { city: 'Kannur, Thazhe Chovva', count: '6,585 Sqft', sub: 'Client: Dr. Ahsan • Zenstudio Architecture', id: 'p5' }
  ];

  return (
    <div className="mvrdv-projects-stage">
      {/* Architectural Projects Archive Hero Banner */}
      <section className="projects-hero-banner">
        <div className="projects-hero-banner-inner">
          <div className="projects-hero-meta">
            <span className="projects-hero-tag">[WORKS] &bull; HBZ CONSTRUCTIONS</span>
            <span className="projects-hero-locs">Calicut &bull; Kannur</span>
          </div>
          <h1 className="projects-hero-title serif">Client Projects &amp; Built Residences</h1>
          <p className="projects-hero-desc">
            Turnkey residential builds constructed by HBZ Constructions across Calicut and Kannur in collaboration with leading regional architects.
          </p>
        </div>
      </section>

      {/* MVRDV Sticky Top Control Bar */}
      <div className="mvrdv-top-bar">
        <div className="mvrdv-bar-left">
          <button
            className="mvrdv-filter-toggle-btn"
            id="mvrdvFilterToggle"
            onClick={() => setFilterOpen(!filterOpen)}
          >
            {filterOpen ? '× Close Filter' : '+ Search & Filter'}
          </button>
          <span className="mvrdv-projects-count" id="mvrdvCount">
            {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        <div className="mvrdv-bar-right">
          <div className="mvrdv-view-switchers">
            <button
              className={`mvrdv-view-btn ${view === 'grid' ? 'active' : ''}`}
              onClick={() => setView('grid')}
            >
              Grid
            </button>
            <button
              className={`mvrdv-view-btn ${view === 'list' ? 'active' : ''}`}
              onClick={() => setView('list')}
            >
              List
            </button>
            <button
              className={`mvrdv-view-btn ${view === 'map' ? 'active' : ''}`}
              onClick={() => setView('map')}
            >
              Map
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Filter Drawer */}
      {filterOpen && (
        <div className="mvrdv-filter-panel" id="mvrdvFilterPanel" style={{ display: 'flex' }}>
          <div className="mvrdv-search-input-wrap">
            <input
              type="text"
              id="mvrdvSearchInput"
              placeholder="Filter by client, location, or architect..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="mvrdv-chips-row">
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#7a7670', textTransform: 'uppercase', letterSpacing: '0.06em', marginRight: '6px' }}>
              Location:
            </span>
            {locations.map((loc) => (
              <button
                key={loc}
                className={`mvrdv-chip ${locationFilter === loc ? 'active' : ''}`}
                onClick={() => setLocationFilter(loc)}
              >
                {loc}
              </button>
            ))}
          </div>

          <div className="mvrdv-chips-row">
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#7a7670', textTransform: 'uppercase', letterSpacing: '0.06em', marginRight: '6px' }}>
              Architect:
            </span>
            {architects.map((arch) => (
              <button
                key={arch}
                className={`mvrdv-chip ${architectFilter === arch ? 'active' : ''}`}
                onClick={() => setArchitectFilter(arch)}
              >
                {arch}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* View 1: MVRDV Edge-to-Edge Flush Grid */}
      {view === 'grid' && (
        <div className="mvrdv-grid" id="mvrdvGridView" style={{ display: 'grid' }}>
          {filtered.map((p) => (
            <Link key={p.id} href={`/project/${p.id}`} className="mvrdv-card">
              <img className="mvrdv-card-img" src={p.image_url} alt={p.client || p.title} loading="lazy" />
              <div className="mvrdv-card-overlay">
                <span className="mvrdv-card-cat">{p.area} &bull; {p.architect}</span>
                <h3 className="mvrdv-card-title">{p.client}</h3>
                <span className="mvrdv-card-meta">{p.location} &bull; {p.construction}</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* View 2: Architectural Catalog Table (List View) */}
      {view === 'list' && (
        <div className="mvrdv-list-view" id="mvrdvListView" style={{ display: 'block' }}>
          <table className="mvrdv-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>Client Name</th>
                <th>Location</th>
                <th>Area</th>
                <th>Architect</th>
                <th>Construction</th>
                <th style={{ textAlign: 'right' }}>Project Page</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, idx) => (
                <tr key={p.id} onClick={() => router.push(`/project/${p.id}`)} style={{ cursor: 'pointer' }}>
                  <td style={{ color: '#8c8881', fontWeight: 600 }}>#0{idx + 1}</td>
                  <td><strong>{p.client}</strong></td>
                  <td>{p.location}</td>
                  <td><span className="pill-badge">{p.area}</span></td>
                  <td>{p.architect}</td>
                  <td>{p.construction}</td>
                  <td style={{ textAlign: 'right' }}><span style={{ fontWeight: 700 }}>&rarr;</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* View 3: Project Geographies */}
      {view === 'map' && (
        <div className="mvrdv-map-view" id="mvrdvMapView" style={{ display: 'block' }}>
          <h2 className="serif" style={{ fontSize: '32px', marginBottom: '8px' }}>Project Locations</h2>
          <p style={{ color: '#7a7670', maxWidth: '54ch', margin: '0 auto 24px' }}>
            Client residences constructed across Calicut and Kannur. Click a location to inspect the project.
          </p>

          <div className="mvrdv-map-container">
            <div className="mvrdv-cities-grid">
              {citySummary.map((c) => (
                <div
                  key={c.id}
                  className="mvrdv-city-card"
                  onClick={() => router.push(`/project/${c.id}`)}
                >
                  <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#c3924e' }}>
                    {c.count}
                  </span>
                  <h4 style={{ fontSize: '18px', margin: '4px 0 6px', color: '#121110' }}>{c.city}</h4>
                  <p style={{ fontSize: '12.5px', color: '#7a7670', margin: '0 0 12px' }}>{c.sub}</p>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#121110' }}>Open Project &rarr;</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
