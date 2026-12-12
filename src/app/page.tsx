'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SAMPLE_PROJECTS, SAMPLE_POSTS } from '@/lib/data';
import { getStoredProjects, getStoredPosts } from '@/lib/store';

export default function HomePage() {
  const router = useRouter();
  const [projects, setProjects] = useState<any[]>(SAMPLE_PROJECTS);
  const [posts, setPosts] = useState<any[]>(SAMPLE_POSTS);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  const touchStartX = React.useRef(0);
  const touchStartY = React.useRef(0);

  const goToSlide = (idx: number) => {
    if (typeof window === 'undefined') return;
    const stage = document.getElementById('sec-projects-wipe');
    if (!stage) return;
    const total = projects.length;
    const transitions = Math.max(1, total - 1);
    const scrollTravel = stage.offsetHeight - window.innerHeight;
    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    const targetScrollY = stageTop + (idx / transitions) * scrollTravel;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  const handleWipeTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleWipeTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
      if (deltaX < 0) {
        if (activeSlideIdx < projects.length - 1) {
          goToSlide(activeSlideIdx + 1);
        }
      } else {
        if (activeSlideIdx > 0) {
          goToSlide(activeSlideIdx - 1);
        }
      }
    }
  };

  useEffect(() => {
    setProjects(getStoredProjects());
    setPosts(getStoredPosts());
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // 1. Hero scroll state + Manifesto word-by-word reveal
    const statementEl = document.getElementById('manifestoRevealText');
    const words = statementEl ? statementEl.querySelectorAll('.reveal-word') : [];
    const totalWords = words.length;

    let manifestoTarget = 0;
    let manifestoCurrent = 0;
    let manifestoTicking = false;

    function updateHeroScrollState() {
      const desc = document.getElementById('heroSilenceDesc');
      const cue = document.getElementById('heroScrollCue');
      const scrollY = window.scrollY || window.pageYOffset;
      if (scrollY > 15) {
        if (desc) desc.classList.add('is-revealed');
        if (cue) cue.classList.add('is-hidden');
      } else {
        if (desc) desc.classList.remove('is-revealed');
        if (cue) cue.classList.remove('is-hidden');
      }
    }

    function calcManifestoTarget() {
      if (!statementEl || !totalWords) return;
      const rect = statementEl.getBoundingClientRect();
      const windowH = window.innerHeight;
      const startY = windowH * 0.85;
      const endY = windowH * 0.18;
      const progress = (startY - rect.top) / (startY - endY);
      manifestoTarget = Math.max(0, Math.min(1, progress));
    }

    function tickManifesto() {
      const diff = manifestoTarget - manifestoCurrent;
      if (Math.abs(diff) > 0.0008) {
        manifestoCurrent += diff * 0.12;
      } else {
        manifestoCurrent = manifestoTarget;
      }

      if (totalWords) {
        words.forEach((word, idx) => {
          const threshold = idx / totalWords;
          if (manifestoCurrent >= threshold) {
            word.classList.add('is-revealed');
          } else {
            word.classList.remove('is-revealed');
          }
        });
      }

      if (Math.abs(manifestoTarget - manifestoCurrent) > 0.0008) {
        requestAnimationFrame(tickManifesto);
      } else {
        manifestoTicking = false;
      }
    }

    // 2. Fullscreen Projects Wipe Engine
    const stage = document.getElementById('sec-projects-wipe');
    const slides = stage ? stage.querySelectorAll<HTMLElement>('.wipe-slide') : [];
    const totalSlides = slides.length;
    const transitions = Math.max(1, totalSlides - 1);

    if (stage && totalSlides > 1) {
      stage.style.height = `${totalSlides * 100}vh`;
    }

    const fixedBottomRow = stage ? stage.querySelector<HTMLElement>('#wipeFixedBottomRow') : null;
    let wipeTarget = 0;
    let wipeCurrent = 0;
    let wipeTicking = false;
    let idleRestoreTimer: any = null;

    function renderWipe(progress: number) {
      if (!stage || totalSlides <= 1) return;
      const p = progress * transitions;

      slides.forEach((slide, idx) => {
        if (idx === 0) {
          const u0 = Math.min(1, Math.max(0, p));
          const o = 1 - u0 * 0.35;
          slide.style.transform = 'translate3d(0, 0, 0)';
          slide.style.opacity = o.toFixed(3);
        } else {
          const u = p - (idx - 1);
          if (u <= 0) {
            slide.style.transform = 'translate3d(0, 100%, 0)';
            slide.style.opacity = '1';
          } else if (u >= 1) {
            const nextU = Math.min(1, Math.max(0, p - idx));
            if (nextU > 0) {
              const o = 1 - nextU * 0.35;
              slide.style.transform = 'translate3d(0, 0, 0)';
              slide.style.opacity = o.toFixed(3);
            } else {
              slide.style.transform = 'translate3d(0, 0, 0)';
              slide.style.opacity = '1';
            }
          } else {
            const translateY = (1 - u) * 100;
            slide.style.transform = `translate3d(0, ${translateY.toFixed(2)}%, 0)`;
            slide.style.opacity = '1';
          }
        }
      });

      let activeIdx = Math.floor(p);
      if (activeIdx >= transitions) activeIdx = transitions - 1;
      const u = p - activeIdx;

      let targetIdx = 0;
      let opacity = 1;
      let shiftY = 0;
      const dipStart = 0.4;
      const dipEnd = 0.6;

      if (p >= transitions) {
        targetIdx = totalSlides - 1;
        opacity = 1;
        shiftY = 0;
      } else if (u < dipStart) {
        targetIdx = activeIdx;
        opacity = 1;
        shiftY = 0;
      } else if (u < 0.5) {
        targetIdx = activeIdx;
        const t = (u - dipStart) / (0.5 - dipStart);
        opacity = Math.max(0.08, 1 - t);
        shiftY = -t * 8;
      } else if (u <= dipEnd) {
        targetIdx = activeIdx + 1;
        const t = (u - 0.5) / (dipEnd - 0.5);
        opacity = Math.max(0.08, t);
        shiftY = (1 - t) * 8;
      } else {
        targetIdx = activeIdx + 1;
        opacity = 1;
        shiftY = 0;
      }

      setActiveSlideIdx(targetIdx);

      if (fixedBottomRow) {
        fixedBottomRow.style.transition = 'none';
        fixedBottomRow.style.opacity = opacity.toFixed(3);
        fixedBottomRow.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
      }

      clearTimeout(idleRestoreTimer);
      idleRestoreTimer = setTimeout(() => {
        if (fixedBottomRow) {
          fixedBottomRow.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
          fixedBottomRow.style.opacity = '1';
          fixedBottomRow.style.transform = 'translate3d(0, 0, 0)';
        }
      }, 150);
    }

    function calcWipeTarget() {
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const scrollTravel = stage.offsetHeight - window.innerHeight;
      if (scrollTravel <= 0) {
        wipeTarget = 0;
        return;
      }
      const scrolled = -rect.top;
      wipeTarget = Math.max(0, Math.min(1, scrolled / scrollTravel));
    }

    function tickWipe() {
      const diff = wipeTarget - wipeCurrent;
      if (Math.abs(diff) > 0.0003) {
        const isMobile = window.innerWidth <= 768;
        const lerpFactor = isMobile ? 0.24 : 0.16;
        wipeCurrent += diff * lerpFactor;
        renderWipe(wipeCurrent);
        requestAnimationFrame(tickWipe);
      } else {
        wipeCurrent = wipeTarget;
        renderWipe(wipeCurrent);
        wipeTicking = false;
      }
    }

    // 3. Parallax Engine
    function updateParallax() {
      const parallaxImg = document.querySelector<HTMLElement>('.manifesto-parallax-img');
      const wrap = document.querySelector<HTMLElement>('.manifesto-parallax-wrap');
      if (parallaxImg && wrap) {
        const rect = wrap.getBoundingClientRect();
        const winH = window.innerHeight;
        if (rect.top < winH && rect.bottom > 0) {
          const progress = (winH - rect.top) / (winH + rect.height);
          const shift = (progress - 0.5) * 40;
          parallaxImg.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.08)`;
        }
      }
    }

    function onScroll() {
      updateHeroScrollState();
      calcManifestoTarget();
      if (!manifestoTicking) {
        manifestoTicking = true;
        requestAnimationFrame(tickManifesto);
      }

      calcWipeTarget();
      if (!wipeTicking) {
        wipeTicking = true;
        requestAnimationFrame(tickWipe);
      }

      updateParallax();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // Initial calculation
    updateHeroScrollState();
    calcManifestoTarget();
    manifestoCurrent = manifestoTarget;
    tickManifesto();

    calcWipeTarget();
    wipeCurrent = wipeTarget;
    renderWipe(wipeCurrent);
    updateParallax();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearTimeout(idleRestoreTimer);
    };
  }, [projects.length]);

  const openContact = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-contact-modal'));
    }
  };

  const scrollToNextSection = () => {
    const secManifesto = document.getElementById('sec-manifesto');
    if (secManifesto) {
      secManifesto.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
    }
  };

  const activeProject = projects[activeSlideIdx] || projects[0];
  const manifestoWords = 'We build presence, not just places, Every project is a quiet study of light, material, and time. We are HBZ.'.split(' ');

  return (
    <div>
      {/* Hero Section (Full-Screen / 100vh Edge-to-Edge) */}
      <section className="hero-silence-stage">
        <img
          className="hero-silence-bg"
          id="heroSilenceBg"
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2560&q=85"
          alt="The Weight of Light • Architectural Scheme"
        />
        <div className="hero-silence-overlay"></div>

        {/* Top Sub-Info within Hero Stage */}
        <div className="hero-top-info">
          <div className="hero-studio-meta">
            <strong>HBZ Design &amp; Constructions</strong>
            <span>Calicut • Kannur</span>
          </div>
          <div className="hero-index-tag" id="heroIndexTag">[01]</div>
        </div>

        {/* Main Headline Content */}
        <div className="hero-main-content">
          <h1 className="hero-silence-title">
            The Architecture of Silence.<br />
            The Permanence of Form.
          </h1>
          <p className="hero-silence-desc" id="heroSilenceDesc">
            Our work dwells in the subtleties,<br />
            the negative space, the lingering hush, the way light fades.
          </p>
          <div
            className="hero-scroll-cue"
            id="heroScrollCue"
            onClick={scrollToNextSection}
            style={{ cursor: 'pointer' }}
            title="Scroll to Reveal"
          >
            <div className="scroll-cue-mouse"><div className="scroll-cue-wheel"></div></div>
            <span className="scroll-cue-label">Scroll to Reveal</span>
          </div>
        </div>

        {/* Bottom Controls & CTA */}
        <div className="hero-bottom-bar">
          <button className="btn-silence" onClick={openContact}>
            <span>Begin the Silence</span>
            <span className="btn-silence-arrow">
              <svg viewBox="0 0 11 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 4.007 6.887 8H4.545l3.482-3.2H0V3.215h8.027L4.529 0h2.342z" fill="currentColor" />
              </svg>
            </span>
          </button>
        </div>
      </section>

      <div className="container site-sections-container">
        {/* Section [02]: Studio Manifesto & Presence */}
        <section className="site-section sec-manifesto" id="sec-manifesto">
          <div className="section-chapter-tag">[02]</div>

          <div className="manifesto-statement-box">
            <h2 className="manifesto-reveal-text" id="manifestoRevealText">
              {manifestoWords.map((w, i) => (
                <React.Fragment key={i}>
                  <span className="reveal-word">{w}</span>{' '}
                </React.Fragment>
              ))}
            </h2>
          </div>

          <div className="manifesto-cols">
            <div className="manifesto-body-col">
              <p className="manifesto-body-text">
                HBZ is a spatial studio and turnkey construction practice rooted in restraint, where every project begins not with ambition, but with observation. We listen before we shape. We remove before we add. We believe that architecture is not about what is built, but what is left behind: the hush, the stillness, the pause.
              </p>
              <button className="manifesto-pill-btn" onClick={openContact}>
                <span>Learn More</span>
                <span className="manifesto-arrow-circle">
                  <svg viewBox="0 0 11 8" fill="none" width="11" height="8">
                    <path d="M11 4.007 6.887 8H4.545l3.482-3.2H0V3.215h8.027L4.529 0h2.342z" fill="#000" />
                  </svg>
                </span>
              </button>
            </div>

            <div className="manifesto-parallax-col">
              <div className="manifesto-parallax-wrap">
                <img
                  className="manifesto-parallax-img"
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85"
                  alt="HBZ Architectural Presence - Concrete Colonnade and Vista"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section [03]: Thirdway-Style Lead-In Section */}
        <section className="site-section sec-lead-in" id="sec-lead-in">
          <div className="lead-in-header">
            <div className="lead-in-chapter">[03] / CLIENT PROJECTS &amp; BUILT WORKS</div>
          </div>

          <div className="lead-in-content-grid">
            <div className="lead-in-left">
              <h2 className="lead-in-title serif">Transforming spaces into extraordinary spatial narratives.</h2>
            </div>
            <div className="lead-in-right">
              <p className="lead-in-desc">
                Every commission begins with pure intention—balancing client ambition, acoustic comfort, structural rhythm, and material permanence. Explore our curated selection of recent residences.
              </p>
              <div className="lead-in-cue">
                <span className="cue-arrow">
                  <svg viewBox="0 0 11 8" fill="none" width="11" height="8">
                    <path d="M11 4.007 6.887 8H4.545l3.482-3.2H0V3.215h8.027L4.529 0h2.342z" fill="#121110" transform="rotate(90 5.5 4)" />
                  </svg>
                </span>
                <span>Scroll down to enter client showcase</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Fullscreen Projects Wipe Showcase (Thirdway FX Award Style) */}
      <section className="projects-wipe-stage" id="sec-projects-wipe">
        <div
          className="projects-wipe-sticky"
          onTouchStart={handleWipeTouchStart}
          onTouchEnd={handleWipeTouchEnd}
        >
          {projects.map((p, idx) => (
            <div
              key={p.id}
              className="wipe-slide"
              data-index={idx}
              style={{
                zIndex: idx + 1,
                transform: idx > 0 ? 'translate3d(0, 100%, 0)' : 'translate3d(0, 0, 0)'
              }}
            >
              <img className="wipe-bg-img" src={p.image_url} alt={p.client || p.title} />
              <div className="wipe-overlay"></div>
            </div>
          ))}

          {/* Constant / Fixed UI Overlay on top of wiping cards */}
          <div className="wipe-fixed-overlay">
            {/* Top Meta Bar */}
            <div className="wipe-top-bar">
              <div className="wipe-tag-group">
                <div className="wipe-chapter-tag">[03] / CLIENT WORKS</div>
              </div>

              {/* Interactive Slide Dots Bar */}
              <div className="wipe-dots-bar" aria-label="Project slide navigation">
                {projects.map((_, i) => (
                  <button
                    key={i}
                    className={`wipe-dot ${i === activeSlideIdx ? 'active' : ''}`}
                    onClick={() => goToSlide(i)}
                    aria-label={`Jump to project ${i + 1}`}
                    title={projects[i]?.client}
                  />
                ))}
              </div>

              <div className="wipe-counter-pill" id="wipeFixedCounter">
                <span>0{activeSlideIdx + 1}</span> / 0{projects.length}
              </div>
            </div>

            {/* Bottom Row */}
            {activeProject && (
              <div className="wipe-bottom-row" id="wipeFixedBottomRow">
                <div className="wipe-left-block" id="wipeFixedLeftBlock">
                  <span className="wipe-cat-pill" id="wipeFixedCatPill">
                    {activeProject.area} &bull; {activeProject.construction || 'HBZ Constructions'}
                  </span>
                  <h2 className="wipe-title" id="wipeFixedTitle">{activeProject.client}</h2>
                  
                  <div className="wipe-mobile-meta-inline">
                    <span>{activeProject.location}</span> &bull; <span>{activeProject.architect}</span>
                  </div>

                  <div className="wipe-cta-group">
                    <Link href={`/project/${activeProject.id}`} className="btn-wipe-case" id="wipeFixedCtaBtn">
                      <span>Explore Project</span>
                      <span className="btn-wipe-arrow">
                        <svg viewBox="0 0 11 8" fill="none" width="11" height="8">
                          <path d="M11 4.007 6.887 8H4.545l3.482-3.2H0V3.215h8.027L4.529 0h2.342z" fill="#ffffff" />
                        </svg>
                      </span>
                    </Link>

                    {/* Mobile swipe hint */}
                    <span className="wipe-mobile-swipe-hint">Swipe &larr;&rarr; to browse</span>
                  </div>
                </div>

                <div className="wipe-right-subtext" id="wipeFixedRightSubtext">
                  <div className="wipe-subtext-meta" id="wipeFixedSubtextMeta">
                    <strong>Location:</strong> {activeProject.location} &bull; <strong>Architect:</strong> {activeProject.architect}
                  </div>
                  <p className="wipe-subtext-desc" id="wipeFixedSubtextDesc">
                    {activeProject.brief}
                  </p>
                  <Link href="/projects" className="wipe-all-link">View All Client Projects &rarr;</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lower Content Container */}
      <div className="container site-sections-container" style={{ paddingTop: '40px' }}>
        {/* Section [04]: Accolade / Pull Quote Banner */}
        <section className="site-section sec-impact" id="sec-impact">
          <div className="quote-banner">
            <div className="section-chapter-tag" style={{ textAlign: 'center', display: 'block', margin: '0 auto 20px' }}>
              [04] / TRACK RECORD
            </div>
            <div className="quote-text serif">
              “The standard of finish and logistical command throughout the scheme was exceptional. HBZ embedded certainty where it mattered most.”
            </div>
            <div className="quote-author">HBZ Constructions • Calicut &amp; Kannur</div>

            <div className="stats-strip">
              <div className="stat-item">
                <div className="stat-number">25,985+</div>
                <div className="stat-label">Sq.ft Active Residential Builds</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">On-Programme Track Record</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">5</div>
                <div className="stat-label">Signature Client Commissions</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section [05]: Field Monographs & Architectural Journal */}
        <section className="site-section sec-home-journal" id="sec-home-journal">
          <div className="journal-sec-header">
            <div className="journal-sec-badge-row">
              <span className="journal-chapter-tag">[05] / FIELD MONOGRAPHS &amp; JOURNAL</span>
            </div>
            <div className="journal-sec-heading-row">
              <div>
                <h2 className="journal-sec-title serif">The Spatial Journal &amp; Field Studies</h2>
                <p className="journal-sec-subtitle">
                  Critical inquiries into proportion, monolithic casting, acoustic silence, and construction procurement. Exclusive technical briefings from our partners.
                </p>
              </div>
              <Link href="/journal" className="journal-view-all-link">Browse All Field Briefings &rarr;</Link>
            </div>
          </div>

          <div className="home-journal-grid">
            {posts.slice(0, 3).map((post) => (
              <div
                key={post.id}
                className="home-journal-card"
                onClick={() => router.push(`/journal/${post.id}`)}
              >
                <div className="home-journal-img-box">
                  <img src={post.image_url} alt={post.title} loading="lazy" />
                  <div className="journal-card-top-badges">
                    <span className="journal-cat-pill">{post.category}</span>
                  </div>
                </div>
                <div className="home-journal-content">
                  <div className="journal-meta-row">
                    <span>{post.date}</span>
                    <span>&bull;</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="home-journal-title serif">{post.title}</h3>
                  <p className="home-journal-excerpt">{(post.excerpt || '').slice(0, 130)}...</p>
                  <div className="home-journal-action-row">
                    <span className="btn-read-monograph">
                      <span>Read Monograph</span> &rarr;
                    </span>
                    <span className="journal-author-tag">{post.author ? post.author.split('•')[0] : 'Partner'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section [06]: Partner Architects & Trust Strip */}
        <section className="site-section sec-clients" id="sec-clients">
          <div className="marquee-section">
            <div className="section-chapter-tag" style={{ textAlign: 'center', display: 'block', margin: '0 auto 16px' }}>
              [06] / ARCHITECTURAL COLLABORATIONS
            </div>
            <div className="marquee-title">In Good Company — Executed Alongside Leading Architectural Practices</div>
            <div className="marquee-logos">
              <span>JK ARCHITECTS CALICUT</span>
              <span>SPACE DEFINE ARCHITECTS</span>
              <span>ZENSTUDIO ARCHITECTURE</span>
              <span>HBZ CONSTRUCTIONS</span>
            </div>
          </div>
        </section>
      </div>

      {/* Section [07]: Full-Bleed Thirdway Architectural CTA Stage */}
      <section className="thirdway-cta-stage" id="sec-cta">
        <div className="thirdway-cta-bg-wrap">
          <img
            className="thirdway-cta-img"
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=85"
            alt="HBZ Architectural Interior - Minimalist Living & Timber Space"
          />
          <div className="thirdway-cta-overlay"></div>
        </div>

        <div className="thirdway-cta-container">
          <div className="thirdway-cta-card">
            <h2 className="thirdway-cta-text">
              If you’re looking to build an exceptional space,{' '}
              <a href="javascript:void(0)" onClick={openContact} className="thirdway-talk-link">
                let’s talk.
              </a>
            </h2>
          </div>
        </div>
      </section>
    </div>
  );
}
