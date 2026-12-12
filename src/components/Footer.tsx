'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const openContact = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-contact-modal'));
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner-container">
        <div className="footer-top-row">
          <div className="footer-brand-block">
            <div className="footer-brand-logo">HBZ<span className="tagline">STUDIO</span></div>
            <p className="footer-brand-mission">Architectural practice and turnkey residential construction studio rooted in Calicut and Kannur.</p>
          </div>

          <div className="footer-nav-columns" style={{ gridTemplateColumns: 'repeat(2, minmax(160px, 1fr))' }}>
            <div className="footer-col">
              <h4>Client Projects</h4>
              <Link href="/project/p1">Joonaith — Mayanad</Link>
              <Link href="/project/p2">Namsheel — Velliparamb</Link>
              <Link href="/project/p3">Hamsa Ali — Nadapuram</Link>
              <Link href="/project/p4">Afsal — Thiruvannur</Link>
              <Link href="/project/p5">Dr. Ahsan — Kannur</Link>
              <Link href="/projects" className="footer-view-all">All Client Projects &rarr;</Link>
            </div>
            <div className="footer-col">
              <h4>Practice &amp; Contact</h4>
              <Link href="/projects">Built Residences</Link>
              <Link href="/calculator">Turnkey Cost Estimator</Link>
              <Link href="/journal">Field Monographs</Link>
              <a
                href="https://maps.app.goo.gl/gpvH6RVNTGcempHV6?g_st=am"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-email"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}
              >
                <MapPin size={14} strokeWidth={1.5} />
                <span>Adams Square, Kozhikode</span>
              </a>
              <a
                href="tel:+917012955484"
                className="footer-email"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Phone size={14} strokeWidth={1.5} />
                <span>+91 70129 55484</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-row">
          <div className="footer-copy">&copy; {new Date().getFullYear()} HBZ Constructions. All rights reserved.</div>
          <div className="footer-links">
            <button onClick={openContact} className="btn-link" style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>
              Direct Studio Inquiry
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
