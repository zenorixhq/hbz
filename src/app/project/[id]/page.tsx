'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getStoredProjects } from '@/lib/store';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params?.id as string;

  const [projects, setProjects] = useState<any[]>([]);
  const [project, setProject] = useState<any | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const touchStartX = React.useRef(0);
  const touchStartY = React.useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(deltaX) > 38 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        nextImage();
      } else {
        prevImage();
      }
    }
  };

  useEffect(() => {
    const all = getStoredProjects();
    setProjects(all);
    const found = all.find((p) => p.id === projectId) || all[0];
    setProject(found);
    setImageIndex(0);
    setDrawerOpen(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [projectId]);

  const images = project ? (project.plates || project.images || [{ url: project.image_url, title: project.client, ratio: '16/9' }]) : [];
  const currentImg = images[imageIndex] || images[0];

  const prevImage = useCallback(() => {
    if (!images.length) return;
    setImageIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const nextImage = useCallback(() => {
    if (!images.length) return;
    setImageIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [prevImage, nextImage]);

  if (!project) {
    return (
      <div style={{ padding: '160px 24px', textAlign: 'center' }}>
        <p>Loading client project...</p>
      </div>
    );
  }

  const currentIdx = projects.findIndex((x) => x.id === project.id);
  const pad = (n: number) => String(n).padStart(2, '0');
  const progressPercent = projects.length ? Math.round(((currentIdx + 1) / projects.length) * 100) : 100;

  const switchProject = (dir: number) => {
    if (!projects.length) return;
    const nextIdx = (currentIdx + dir + projects.length) % projects.length;
    router.push(`/project/${projects[nextIdx].id}`);
  };

  const openContact = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('open-contact-modal', {
          detail: { context: `Project Inquiry: ${project.client} (${project.location})` }
        })
      );
    }
  };

  const getRatio = (img: any) => img?.ratio || '16/9';
  const getTitle = (img: any) => img?.title || project.client;
  const getUrl = (img: any) => (typeof img === 'string' ? img : img?.url || project.image_url);
  const getDims = (img: any) => img?.dims || '';

  return (
    <div className="vvd-stage" id="vvdStage">
      {/* Left Column: Bespoke Architectural Index & Client Navigation */}
      <aside className="vvd-sidebar">
        <div>
          <div className="vvd-sidebar-header">
            <span className="vvd-badge-tag">[WORKS] / CLIENT DOSSIER</span>
            <div className="vvd-scheme-progress">
              <span>Project {pad(currentIdx + 1)} of {pad(projects.length)}</span>
              <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>{progressPercent}%</span>
            </div>
            <div className="vvd-progress-bar-wrap">
              <div className="vvd-progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
            <Link href="/projects" className="vvd-back-link">
              <span>&larr;</span> <span>All Client Projects</span>
            </Link>
          </div>

          <div className="vvd-cat-section-title">Client Index</div>
          <ul className="vvd-cat-menu">
            {projects.map((pItem, idx) => {
              const isActive = pItem.id === project.id;
              return (
                <li
                  key={pItem.id}
                  className={`vvd-cat-item ${isActive ? 'active' : ''}`}
                  onClick={() => router.push(`/project/${pItem.id}`)}
                >
                  <span>{pad(idx + 1)}. {pItem.client}</span>
                  <span style={{ fontSize: '11px', opacity: 0.55 }}>{pItem.area}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="vvd-sidebar-bottom">
          <ul className="vvd-archive-links">
            <li className="vvd-archive-item"><Link href="/projects">All Projects Grid</Link></li>
            <li className="vvd-archive-item"><Link href="/calculator">Cost Estimator</Link></li>
            <li className="vvd-archive-item"><Link href="/journal">Monographs &amp; Journal</Link></li>
            <li className="vvd-archive-item">
              <a href="javascript:void(0)" onClick={openContact}>Direct Inquiries</a>
            </li>
          </ul>
        </div>
      </aside>

      {/* Center Column: Framed Spatial Image & Floating Navigation Capsule */}
      <main className="vvd-center-stage">
        {/* Mobile-only header strip */}
        <div className="vvd-mobile-top-bar">
          <Link href="/projects" className="vvd-mobile-back-link">
            <span>&larr;</span> <span>All Projects</span>
          </Link>
          <div className="vvd-mobile-counter">
            <span>Project {pad(currentIdx + 1)} of {pad(projects.length)}</span>
          </div>
        </div>

        <button className="vvd-side-prev" onClick={prevImage} title="Previous Photo">&#8592;</button>

        <div
          className="vvd-image-frame"
          id="vvdImageFrame"
          style={{ aspectRatio: getRatio(currentImg) }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="vvd-image-caption-strip" id="vvdImageCaption">{getTitle(currentImg)}</div>
          <img className="vvd-portrait-img" id="vvdPortraitImg" src={getUrl(currentImg)} alt={project.client} />
        </div>

        <div className="vvd-gallery-capsule">
          <button className="vvd-capsule-btn" onClick={prevImage} title="Previous Photo">&#8592;</button>
          <span className="vvd-capsule-counter" id="vvdImageCounter">{pad(imageIndex + 1)} / {pad(images.length)}</span>
          <span className="vvd-capsule-dims" id="vvdImageDims">
            {getRatio(currentImg).replace('/', ':')}{getDims(currentImg) ? ` • ${getDims(currentImg)}` : ''}
          </span>
          <button className="vvd-capsule-btn" onClick={nextImage} title="Next Photo">&#8594;</button>
          <span className="vvd-capsule-hint">&bull; &#8592;&#8594; cycles plates</span>
        </div>

        <button className="vvd-side-next" onClick={nextImage} title="Next Photo">&#8594;</button>
      </main>

      {/* Right Column: Typographic Plaque, Client Specs & Scheme Cues */}
      <aside className="vvd-right-panel">
        <div className="vvd-meta-block">
          <div className="vvd-typology-tag">Client Project &bull; {pad(currentIdx + 1)}</div>
          <h2 className="vvd-project-title serif">{project.client}</h2>

          <div className="specs-strip vvd-specs-strip">
            <div className="vvd-spec-row">
              <span className="vvd-spec-lbl">Client Name</span>
              <span className="vvd-spec-val">{project.client}</span>
            </div>
            <div className="vvd-spec-row">
              <span className="vvd-spec-lbl">Location</span>
              <span className="vvd-spec-val">{project.location}</span>
            </div>
            <div className="vvd-spec-row">
              <span className="vvd-spec-lbl">Area</span>
              <span className="vvd-spec-val">{project.area}</span>
            </div>
            <div className="vvd-spec-row">
              <span className="vvd-spec-lbl">Architect</span>
              <span className="vvd-spec-val" style={{ fontSize: '12px', maxWidth: '190px', textAlign: 'right' }}>
                {project.architect}
              </span>
            </div>
            <div className="vvd-spec-row">
              <span className="vvd-spec-lbl">Construction</span>
              <span className="vvd-spec-val">{project.construction}</span>
            </div>
          </div>

          <button className="vvd-dossier-btn" onClick={() => setDrawerOpen(true)}>
            <span>Project Photos &amp; Dossier</span>
            <span>&rarr;</span>
          </button>
        </div>

        {/* Mobile Fast Client Switcher Chips */}
        <div className="vvd-mobile-client-chips">
          <div className="vvd-mobile-chips-title">All Signature Builds:</div>
          <div className="vvd-mobile-chips-scroll">
            {projects.map((pItem, idx) => (
              <button
                key={pItem.id}
                className={`vvd-mobile-chip ${pItem.id === project.id ? 'active' : ''}`}
                onClick={() => router.push(`/project/${pItem.id}`)}
              >
                {pad(idx + 1)}. {pItem.client}
              </button>
            ))}
          </div>
        </div>

        <div className="vvd-vertical-cues">
          <div className="vvd-cue-buttons-row">
            <button
              className="vvd-nav-pill"
              onClick={() => switchProject(-1)}
              style={currentIdx === 0 ? { opacity: 0.4, pointerEvents: 'none' } : undefined}
            >
              &larr; Prev Client
            </button>
            <button
              className="vvd-nav-pill"
              onClick={() => switchProject(1)}
            >
              Next Client &rarr;
            </button>
          </div>
          <div className="vvd-scroll-hint">&#8592;&#8594; cycles project photos &bull; Click Next Client to browse</div>
        </div>
      </aside>

      {/* More Info Slide-Over Monograph Drawer */}
      <div
        className={`vvd-drawer ${drawerOpen ? 'open' : ''}`}
        id="vvdDrawer"
        onClick={(e) => {
          if (e.target === e.currentTarget) setDrawerOpen(false);
        }}
      >
        <div className="vvd-drawer-card">
          <button className="vvd-drawer-close" onClick={() => setDrawerOpen(false)}>&times;</button>

          <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#c3924e', marginBottom: '6px', display: 'block' }}>
            Client Dossier &bull; Project {pad(currentIdx + 1)}
          </span>
          <h3 className="vvd-drawer-title serif">{project.client}</h3>
          <div className="vvd-drawer-meta">{project.location} &bull; {project.area} &bull; {project.architect}</div>

          <div className="vvd-drawer-body">
            <p>{project.brief}</p>
          </div>

          {/* Architectural Multi-Scale Plates Strip */}
          <div className="vvd-plates-section">
            <div className="vvd-plates-heading">
              <h5>Project Photos ({images.length})</h5>
              <span style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>Click to inspect plate</span>
            </div>
            <div className="vvd-plates-grid">
              {images.map((img: any, idx: number) => (
                <div
                  key={idx}
                  className={`vvd-plate-thumb ${idx === imageIndex ? 'active' : ''}`}
                  onClick={() => {
                    setImageIndex(idx);
                    setDrawerOpen(false);
                  }}
                  title={getTitle(img)}
                >
                  <img src={getUrl(img)} alt={`Plate ${idx + 1}`} loading="lazy" />
                  <span className="vvd-plate-ratio-badge">{getRatio(img).replace('/', ':')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="vvd-specs-grid">
            <div className="vvd-spec-item">
              <h5>Client Name</h5>
              <p>{project.client}</p>
            </div>
            <div className="vvd-spec-item">
              <h5>Location</h5>
              <p>{project.location}</p>
            </div>
            <div className="vvd-spec-item">
              <h5>Area</h5>
              <p>{project.area}</p>
            </div>
            <div className="vvd-spec-item">
              <h5>Architect</h5>
              <p>{project.architect}</p>
            </div>
            <div className="vvd-spec-item">
              <h5>Construction</h5>
              <p>{project.construction}</p>
            </div>
          </div>

          <div style={{ marginTop: '24px' }}>
            <button onClick={() => { setDrawerOpen(false); openContact(); }} className="btn-talk" style={{ width: '100%', justifyContent: 'center' }}>
              <span>Inquire About Similar Build</span>
              <span className="arrow-circle">&rarr;</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
