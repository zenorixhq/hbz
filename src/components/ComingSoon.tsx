'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { recordNewLead } from '@/lib/store';

export default function ComingSoon() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [projectNote, setProjectNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || phone.trim().length < 7) {
      setError('Please enter your name and a valid phone or WhatsApp number.');
      return;
    }

    recordNewLead({
      name: name.trim(),
      phone: phone.trim(),
      source: 'Coming Soon Domain Inquiry',
      details: projectNote.trim() || 'Pre-launch inquiry from Coming Soon page'
    });

    setError('');
    setSubmitted(true);
    setName('');
    setPhone('');
    setProjectNote('');
  };

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '120px 24px 80px',
        background: 'var(--bg)',
        position: 'relative'
      }}
    >
      <div style={{ maxWidth: '720px', width: '100%', textAlign: 'center' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: '999px',
            border: '1px solid var(--border)',
            background: 'var(--surface)',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--accent-gold)',
            marginBottom: '24px'
          }}
        >
          <span className="pulse-dot"></span>
          <span>HBZ Constructions • Calicut &amp; Kannur</span>
        </div>

        <h1
          className="serif"
          style={{
            fontSize: 'clamp(36px, 6vw, 68px)',
            fontWeight: 400,
            lineHeight: 1.1,
            margin: '0 0 20px',
            fontFamily: 'var(--font-serif)'
          }}
        >
          Something New Is Coming.
        </h1>

        <p
          style={{
            fontSize: '16px',
            color: 'var(--text-muted)',
            lineHeight: 1.65,
            maxWidth: '560px',
            margin: '0 auto 40px'
          }}
        >
          Our new digital home for <strong>HBZ Constructions</strong> is launching soon. Leave your details below for upcoming turnkey residential builds, project inquiries, or consultations.
        </p>

        {/* Pre-launch Lead Capture Card */}
        <div
          className="calc-card"
          style={{
            maxWidth: '540px',
            margin: '0 auto 36px',
            padding: '32px',
            textAlign: 'left',
            boxShadow: '0 16px 48px rgba(0,0,0,0.04)'
          }}
        >
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '16px 0' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', background: 'var(--bg)', border: '1px solid var(--border)', marginBottom: '12px', color: '#2e7d32' }}>
                <Check size={18} strokeWidth={1.5} />
              </div>
              <h3 className="serif" style={{ fontSize: '22px', margin: '0 0 8px' }}>
                Thank You. We&apos;ll Be in Touch.
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '0 0 18px' }}>
                Your inquiry has been received by the HBZ Constructions team.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-secondary"
                style={{ padding: '10px 18px', fontSize: '12px' }}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div
                style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--accent-gold)',
                  fontWeight: 700,
                  marginBottom: '14px'
                }}
              >
                Direct Project Inquiry
              </div>

              <div className="input-row">
                <div className="input-group">
                  <label>Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Joonaith"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label>Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 70129 55484"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="input-group" style={{ marginTop: '6px' }}>
                <label>Plot Location &amp; Approx. Area (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Calicut / Kannur, 3,500 Sqft"
                  value={projectNote}
                  onChange={(e) => setProjectNote(e.target.value)}
                />
              </div>

              {error && (
                <div
                  style={{
                    color: '#d32f2f',
                    fontSize: '12px',
                    marginTop: '8px',
                    padding: '8px 12px',
                    background: 'rgba(211,47,47,0.08)',
                    borderRadius: '4px'
                  }}
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="btn-talk"
                style={{
                  width: '100%',
                  marginTop: '16px',
                  padding: '14px 20px',
                  fontSize: '14px',
                  justifyContent: 'center'
                }}
              >
                <span>Request Callback</span>
                <span className="arrow-circle">&rarr;</span>
              </button>
            </form>
          )}
        </div>

        {/* Subtle Owner / Client Preview Links */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap',
            fontSize: '12px',
            color: 'var(--text-muted)'
          }}
        >
          <Link href="/?preview=1" style={{ color: 'var(--text-muted)', textDecoration: 'underline' }}>
            Preview Full Website
          </Link>
          <span>•</span>
          <Link href="/projects" style={{ color: 'var(--text-muted)', textDecoration: 'underline' }}>
            Client Projects
          </Link>
          <span>•</span>
          <Link href="/calculator" style={{ color: 'var(--text-muted)', textDecoration: 'underline' }}>
            Cost Estimator
          </Link>
        </div>
      </div>
    </section>
  );
}
