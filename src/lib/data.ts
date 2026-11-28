// HBZ Architectural Studio Datasets & Configurations

export const SAMPLE_LEADS = [
  {
    id: 'lead_001',
    name: 'Lord Alistair Sterling',
    phone: 'alistair.sterling@mayfairholding.co.uk',
    source: 'Direct Studio Consultation',
    status: 'Meeting Booked',
    details: 'Complete 4-storey Grade II listed townhouse restoration in Belgravia, London. Seeking monolithic stone staircase and acoustic cedar courtyard.',
    post_id: 'Belgravia Townhouse Scheme',
    notes: 'Site inspection meeting scheduled for next Thursday 11:00 AM with studio director.',
    created_at: new Date(Date.now() - 6 * 86400000).toISOString()
  },
  {
    id: 'lead_002',
    name: 'Dr. Marcus & Eleanor Vance',
    phone: '+44 7911 884210',
    source: 'Calculator: Flooring & Materials',
    status: 'Proposal Sent',
    details: 'Flooring Calculation: Italian Poured Terrazzo (4,200 sq.ft) with 10% wastage allowance. Total Projected Investment: £147,000.',
    post_id: 'Calculator: Flooring Estimator',
    notes: 'Sent formal materials schedule and terrazzo slab samples via courier.',
    created_at: new Date(Date.now() - 4 * 86400000).toISOString()
  },
  {
    id: 'lead_003',
    name: 'Kenji Takahashi',
    phone: 'k.takahashi@mori-developments.jp',
    source: 'Project Scheme Dossier',
    status: 'New',
    details: 'Commissioning inquiry inspired by Palazzo Molteni Tokyo (Scheme 01). Retail & exhibition flagship in Minami-Aoyama (2,100 m²).',
    post_id: 'p1',
    notes: 'Requires preliminary zoning envelope consultation by mid-November.',
    created_at: new Date(Date.now() - 2 * 86400000).toISOString()
  },
  {
    id: 'lead_004',
    name: 'Arch. Helena Rostova',
    phone: 'h.rostova@atelier-rostova.ch',
    source: 'Journal Unlock',
    status: 'Contacted',
    details: 'Journal Monograph Unlock: Comparative Monograph — Structural Steel Framing vs Post-Tensioned Concrete in Contemporary Residential Spans.',
    post_id: 'post1',
    notes: 'Discussed Zurich lakeside residential engineering collaboration.',
    created_at: new Date(Date.now() - 1 * 86400000).toISOString()
  },
  {
    id: 'lead_005',
    name: 'Julian de Vries',
    phone: 'julian@antwerpartfoundation.org',
    source: 'Calculator: Wall Cladding & Acoustics',
    status: 'New',
    details: 'Wall Cladding & Acoustic Estimation: Slatted Acoustic Smoked Oak (3,600 sq.ft) for contemporary sculpture pavilion. Total Projected: £126,000.',
    post_id: 'Calculator: Wall Cladding',
    notes: '',
    created_at: new Date(Date.now() - 12 * 3600000).toISOString()
  }
];

export const SAMPLE_PROJECTS = [
  {
    "id": "p1",
    "scheme_num": "01",
    "title": "Joonaith Residence",
    "client": "Joonaith",
    "location": "Mayanad, Calicut",
    "area": "3,300 Sqft",
    "gia": "3,300 Sqft",
    "architect": "Jk Architects Calicut",
    "construction": "HBZ Constructions",
    "typology": "Private Residence",
    "status": "In Progress",
    "year": "2026",
    "brief": "3,300 Sqft residence at Mayanad, Calicut. Architect: Jk Architects Calicut. Construction: HBZ Constructions.",
    "image_url": "/assets/projects/joonaith-render.jpg",
    "plates": [
      {
        "url": "/assets/projects/joonaith-render.jpg",
        "title": "3D Elevation Render — Joonaith Residence (Mayanad, Calicut)",
        "ratio": "16/9",
        "orientation": "landscape",
        "dims": "1920 × 1080 px"
      },
      {
        "url": "/assets/projects/joonaith-site-1.jpg",
        "title": "Site Progress — Main Structural Elevation",
        "ratio": "4/3",
        "orientation": "landscape",
        "dims": "1600 × 1200 px"
      },
      {
        "url": "/assets/projects/joonaith-site-2.jpg",
        "title": "Site Progress — Stepped Cornice & Fascia Detailing",
        "ratio": "3/4",
        "orientation": "portrait",
        "dims": "1200 × 1600 px"
      }
    ]
  },
  {
    "id": "p2",
    "scheme_num": "02",
    "title": "Namsheel Residence",
    "client": "Namsheel",
    "location": "Velliparamb, Calicut",
    "area": "4,300 Sqft",
    "gia": "4,300 Sqft",
    "architect": "Jaseera Jaleel - Space Define Architects",
    "construction": "HBZ Constructions",
    "typology": "Private Residence",
    "status": "In Progress",
    "year": "2026",
    "brief": "4,300 Sqft residence at Velliparamb, Calicut. Architect: Jaseera Jaleel - Space Define Architects. Construction: HBZ Constructions.",
    "image_url": "/assets/projects/namsheel-render.jpg",
    "plates": [
      {
        "url": "/assets/projects/namsheel-render.jpg",
        "title": "3D Elevation Render — Namsheel Residence (Space Define Architects)",
        "ratio": "16/9",
        "orientation": "landscape",
        "dims": "1920 × 1080 px"
      },
      {
        "url": "/assets/projects/namsheel-site.jpg",
        "title": "Site Progress — Structural & Roof Framing",
        "ratio": "4/3",
        "orientation": "landscape",
        "dims": "1600 × 1200 px"
      }
    ]
  },
  {
    "id": "p3",
    "scheme_num": "03",
    "title": "Hamsa Ali Residence",
    "client": "Hamsa Ali",
    "location": "Nadapuram, Calicut",
    "area": "9,000 Sqft",
    "gia": "9,000 Sqft",
    "architect": "Zenstudio Architecture Calicut",
    "construction": "HBZ Constructions",
    "typology": "Private Residence",
    "status": "Featured",
    "year": "2026",
    "brief": "9,000 Sqft residence at Nadapuram, Calicut. Architect: Zenstudio Architecture Calicut. Construction: HBZ Constructions.",
    "image_url": "/assets/projects/hamsa-ali-1.jpg",
    "plates": [
      {
        "url": "/assets/projects/hamsa-ali-1.jpg",
        "title": "3D Render — Front Compound & Grand Facade",
        "ratio": "16/9",
        "orientation": "landscape",
        "dims": "1920 × 1080 px"
      },
      {
        "url": "/assets/projects/hamsa-ali-2.jpg",
        "title": "3D Render — Full Elevation & Columned Portico",
        "ratio": "16/9",
        "orientation": "landscape",
        "dims": "1920 × 1080 px"
      }
    ]
  },
  {
    "id": "p4",
    "scheme_num": "04",
    "title": "Afsal Residence",
    "client": "Afsal",
    "location": "Thiruvannur, Calicut",
    "area": "2,800 Sqft",
    "gia": "2,800 Sqft",
    "architect": "Zenstudio Architecture Calicut",
    "construction": "HBZ Constructions",
    "typology": "Private Residence",
    "status": "Featured",
    "year": "2026",
    "brief": "2,800 Sqft residence at Thiruvannur, Calicut. Architect: Zenstudio Architecture Calicut. Construction: HBZ Constructions.",
    "image_url": "/assets/projects/afsal-render.jpg",
    "plates": [
      {
        "url": "/assets/projects/afsal-render.jpg",
        "title": "3D Elevation Render — Afsal Residence (Thiruvannur, Calicut)",
        "ratio": "16/9",
        "orientation": "landscape",
        "dims": "1920 × 1080 px"
      }
    ]
  },
  {
    "id": "p5",
    "scheme_num": "05",
    "title": "Dr. Ahsan Residence",
    "client": "Dr. Ahsan",
    "location": "Kannur, Thazhe Chovva",
    "area": "6,585 Sqft",
    "gia": "6,585 Sqft",
    "architect": "Zenstudio Architecture",
    "construction": "HBZ Constructions",
    "typology": "Private Residence",
    "status": "Featured",
    "year": "2026",
    "brief": "6,585 Sqft residence at Kannur, Thazhe Chovva. Architect: Zenstudio Architecture. Construction: HBZ Constructions.",
    "image_url": "/assets/projects/dr-ahsan-render.jpg",
    "plates": [
      {
        "url": "/assets/projects/dr-ahsan-render.jpg",
        "title": "3D Elevation Render — Dr. Ahsan Residence (Kannur, Thazhe Chovva)",
        "ratio": "16/9",
        "orientation": "landscape",
        "dims": "1920 × 1080 px"
      }
    ]
  }
];

export const SAMPLE_POSTS = [
  {
    id: 'b1',
    title: 'Structural Steel vs Post-Tensioned Concrete: Procurement Velocity & Cost in 2026',
    category: 'Technical Briefing',
    date: 'October 2026',
    readTime: '6 min read',
    author: 'Elena Vance • Partner, Engineering Practice',
    excerpt: 'Cost, timeline, and durability trade-offs for commercial mid-rise builds. When a client asks whether to frame in structural steel or post-tensioned concrete, the real answer hinges on craneage restrictions, site logistics, and procurement velocity.',
    body: `The procurement dilemma on restricted metropolitan sites rarely comes down to simple material unit rates. It hinges on craneage swing clearances, municipal street closure licensing, and the contractual lead times of international steel mills in volatile global trade corridors.

## Structural Efficiency & Acoustic Floor Heights

Across fifteen recently delivered European commercial schemes, post-tensioned (PT) concrete consistently slashed floor slab thickness by up to 140mm per level compared to composite steel deck construction. Across eight levels, this structural delta unlocks an entire additional usable storey within municipal height ceilings—fundamentally transforming scheme feasibility for institutional owners.

> “On restricted metropolitan footprints, post-tensioned floor slabs slash structural thickness by up to 140mm per level. Across eight levels, this unlocks an entire additional usable floor plate without breaching municipal height ceilings.”

## Procurement Velocity & Critical Path Analysis

Below six storeys with expansive column grids, structural steel delivers rapid on-site assembly. However, once buildings exceed 24 metres, the vibration damping and deflection limits required for prime corporate and luxury residential occupiers swing the balance decisively toward monolithic PT concrete.

- Steel Procurement Lead Times: 18–26 weeks from mill allocation to site erection.
- Concrete PT Cycle Speed: 7-day floor-to-floor pour cycle with re-usable formwork.
- Slab Depth Differential: 180mm PT slab vs 320mm composite steel beam + deck.
- Embodied Carbon Mitigation: 32% reduction achieved via 50% GGBS cement replacement.

## Contractor Risk Allocation & Supply Buffer

To safeguard developers against holding-cost slippage, HBZ recommends locking mill billets at Stage 3 tender while simultaneously designing PT casting tolerances to accept hybrid precast edge beams and in-situ perimeter ringbeams.`,
    image_url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'b2',
    title: 'Navigating Municipal Planning & Approval Timelines: The Critical Path',
    category: 'Field Report',
    date: 'September 2026',
    readTime: '5 min read',
    author: 'Marcus Thorne • Director of Urban Planning',
    excerpt: 'What has changed in statutory approval committees and how to sequence your submission package. Municipal bodies have accelerated digital validation benchmarks, radically reshaping pre-construction milestones.',
    body: `Municipal planning authorities have universally migrated to algorithmic digital validation models. The traditional sequential approach—submitting an entire scheme and awaiting committee determination—now introduces crippling holding costs for developers and institutional funds.

## Critical Path Sequencing for Heritage Contexts

When developing within designated conservation enclaves in London, Paris, or Tokyo, planning authorities scrutinise massing plinths and daylighting far more rigorously than interior fit-outs. Early baseline environmental testing is essential.

> “The key to rapid planning clearance is early statutory alignment on daylight-sunlight envelope envelopes before architectural envelopes are frozen.”

## Structured Engagement & Statutory Protocols

Proactive sequencing of statutory milestones prevents costly revisions during public inquiry phases:

- Pre-Application Consultation: 8-week structured engagement with conservation officers and amenity societies.
- Microclimate & Daylight Analysis: Independent 3D daylight/sunlight BRE tests completed before public hearings.
- Heritage Material Testing: Physical masonry and bronze sample panels erected on-site for conservation officer sign-off.
- Section 106 & Community Infrastructure Levy: Proactive negotiation of public realm contributions to eliminate planning condition delays.

## De-risking Statutory Determination

By embedding environmental mitigation directly into the initial design dossier, approval velocity is accelerated by an average of 4.2 months across statutory planning boards.`,
    image_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'b3',
    title: 'Acoustic Stillness in Monolithic Timber Construction',
    category: 'Material Study',
    date: 'August 2026',
    readTime: '6 min read',
    author: 'Soren Lindqvist • Material Research Fellow',
    excerpt: 'Mass timber offers unparalleled warmth and carbon benefits, but low-frequency acoustic isolation requires meticulous decoupling. Insights from our Swiss residential tests.',
    body: `Cross-Laminated Timber (CLT) is revered for its biophilic warmth, rapid assembly velocity, and carbon sequestration. Yet, timber's inherent lightweight density presents a formidable architectural challenge: low-frequency impact sound transmission.

## The Low-Frequency Acoustic Paradox

Traditional resilient metal channels fail to damp footfall frequencies between 50 and 80 Hertz. True acoustic stillness in contemporary timber architecture demands complete multi-layer elastomeric mass decoupling rather than single-plane dampening.

> “Traditional resilient metal channels fail to damp footfall frequencies between 50 and 80 Hertz. True acoustic silence in timber architecture demands multi-layer elastomeric mass decoupling.”

## Laboratory Benchmarks: Zurich Residential Enclave

During rigorous field testing across our Zurich residential enclave, our material research group developed an entirely dry acoustic buildup that surpasses luxury 5-star hospitality standards without pouring wet screed onto dry timber decks:

- Dry Granulated Cork Sub-Screed: 45mm high-density mineralized cork granules providing mass without moisture.
- Resilient Elastomeric Pads: Isolating perimeter baseplates to halt flanking transmission along vertical CLT walls.
- Impact Sound Level (L'n,w): Measured at 39 dB (exceeding luxury standard of ≤ 44 dB).
- Airborne Sound Insulation (R'w + Ctr): Measured at 58 dB, guaranteeing total conversational privacy.

## Material Durability & Long-Term Creep

Long-term testing confirms that elastomeric granulated cork exhibits less than 0.8% creep deformation over a 30-year lifecycle simulation, providing enduring acoustic isolation for high-value residential schemes.`,
    image_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'b4',
    title: 'The Poetics of Negative Space: Daylighting, Shading, and Thermal Permanence',
    category: 'Monograph',
    date: 'July 2026',
    readTime: '7 min read',
    author: 'HBZ Architectural Studio',
    excerpt: 'Architecture is not merely what is constructed, but the void left behind. A study of light penetration, micro-climatic breezeways, and thermal permanence.',
    body: `In our continuous dialogue with European minimalism and Japanese spatial philosophy, negative space is never an emptiness to be filled. It is an active architectural instrument that governs natural daylight, thermal permanence, and atmospheric stillness.

## The Architectural Void as an Active Instrument

Light does not exist in isolation; it requires deep mineral reveals, textural shadow, and measured aperture proportions to attain tactile weight.

> “Light does not exist in isolation; it requires deep mineral reveals and carefully positioned shadow to attain tactile weight.”

## Thermal Permanence and Natural Breezeways

By carving multi-storey void volumes and lightwells through the centre of private residences and corporate headquarters, we establish natural stack ventilation that cools interior chambers without mechanical HVAC dependencies:

- Deep Recessed Reveals: 450mm exterior aperture recesses that eliminate harsh mid-day summer solar gain.
- Micro-Climatic Courtyards: Water mirrors and shaded stone plinths that pre-cool incoming air by 3.5°C.
- Passive Thermal Storage: Exposed basalt and board-formed concrete slabs that absorb daytime thermal energy and gently release warmth as evening temperatures drop.
- Visual Serenity Index: 92% of occupants reported significantly lower cognitive stress levels in spaces with uncompromised axial sightlines to private courtyard gardens.

## Enduring Spatial Experience

When spatial volume is prioritized over decorative ornament, the building becomes a tranquil sanctuary that gracefully registers the passage of the sun and changing seasons.`,
    image_url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
  }
];

export const HOUSE_CITY_CONFIG = {
  bengaluru: { name: 'Bengaluru', baseFactor: 1.0, parkingPerBay: 220000 },
  hyderabad: { name: 'Hyderabad', baseFactor: 0.96, parkingPerBay: 200000 },
  mumbai:    { name: 'Mumbai / MMR', baseFactor: 1.25, parkingPerBay: 300000 },
  delhi:     { name: 'Delhi NCR', baseFactor: 1.15, parkingPerBay: 260000 },
  chennai:   { name: 'Chennai', baseFactor: 0.98, parkingPerBay: 210000 },
  pune:      { name: 'Pune', baseFactor: 1.04, parkingPerBay: 230000 },
  london:    { name: 'London (UK)', baseFactor: 4.8, parkingPerBay: 950000 },
  global:    { name: 'International / Other', baseFactor: 1.1, parkingPerBay: 250000 }
};

export const HOUSE_PACKAGES = {
  classic: {
    key: 'classic',
    name: 'Classic Standard',
    tagline: 'Reliable Turnkey Construction',
    ratePerSqFt: 2150,
    warranty: '5 Years Structural Warranty',
    steel: 'Fe550 TMT Bars (Kamdhenu / Jindal)',
    cement: 'OPC / PPC 53 Grade (Ultratech / Dalmia)',
    flooring: 'Vitrified Tiles 2×2 ft (Kajaria / Somany)',
    plumbing: 'Concealed CPVC/PVC (Astral / Supreme)',
    electrical: 'Fire-Resistant Copper Wires (Anchor / Havells)',
    paint: 'Tractor Emulsion & Ace Weatherproof',
    features: [
      'Standard RCC Column & SMRF Foundation (up to 5ft)',
      'Solid Concrete Block Masonry (6" ext / 4" int)',
      'Flush Doors with Hardwood Frame & Cylinder Lock',
      '3-Track Powder-Coated Aluminum Sliding Windows',
      'Sintex 1000L Overhead Tank & 4000L Sump Tank'
    ]
  },
  premium: {
    key: 'premium',
    name: 'Premium Executive',
    badge: 'Most Popular',
    tagline: 'Architectural Grade Finishes & Longevity',
    ratePerSqFt: 2750,
    warranty: '10 Years Structural Warranty',
    steel: 'Tata Tiscon / JSW Neosteel Fe550D',
    cement: 'UltraTech Super / ACC Concrete Plus',
    flooring: 'Large Format Vitrified 4×2 ft / Granite Accents',
    plumbing: 'Jaquar / Kohler CP & Sanitaryware',
    electrical: 'Schneider / Legrand Modular with MCB Box',
    paint: 'Asian Paints Royale Luxury Interior & Apex Ultima',
    features: [
      'Teak Wood Main Door Frame & Designer Shutter',
      'Granite Kitchen Countertop with Franke SS Sink',
      'UPVC 3-Track Windows with Mosquito Mesh & Toughened Glass',
      'Dual Waterproofing Treatment & Anti-Termite Guarantee',
      'Concealed Piping for AC, Inverter & Solar Water Heater'
    ]
  },
  royale: {
    key: 'royale',
    name: 'Royale Signature Villa',
    badge: 'Luxury Spec',
    tagline: 'Monolithic Architectural Masterpiece',
    ratePerSqFt: 3850,
    warranty: '15 Years Comprehensive Warranty',
    steel: 'Tata Tiscon Super-Ductile Corrosion-Resistant Fe550D',
    cement: 'UltraTech Weather Plus Hydrophobic Cement',
    flooring: 'Imported Italian Marble / Engineered Solid Hardwood',
    plumbing: 'Grohe / Bravat / Duravit Concealed Wall-Hung',
    electrical: 'Legrand Arteor / Lutron Smart Home Automation',
    paint: 'PU Polish Woodwork & Asian Paints Royale Aspira',
    features: [
      'Double-Height Living Glazing & Thermal-Break Systems',
      'Custom Bespoke Teak / Accoya Joinery Throughout',
      'Concealed VRV / Multi-Split HVAC Ducting Provisions',
      'Rooftop Terrace Landscaping & Pergola Structure',
      'Dedicated HBZ Senior Principal Site Architect Supervision'
    ]
  }
};

export const HOUSE_CURRENCY_RATES = {
  '₹': 1,
  '$': 0.012,
  '£': 0.0095,
  '€': 0.011
};

export const MATERIAL_PRESETS = {
  tiles:    { name: 'Ceramic / Porcelain Tiles', defaultTileL: 4, defaultTileW: 2, tileUnit: 'ft', price: 200, install: 50 },
  marble:   { name: 'Italian Marble Slabs',      defaultTileL: 5, defaultTileW: 3, tileUnit: 'ft', price: 380, install: 90 },
  granite:  { name: 'Granite Stone',             defaultTileL: 3, defaultTileW: 2, tileUnit: 'ft', price: 240, install: 60 },
  wood:     { name: 'Hardwood / Parquet Planks', defaultTileL: 4, defaultTileW: 0.5, tileUnit: 'ft', price: 280, install: 75 },
  vinyl:    { name: 'Luxury Vinyl Tiles (LVT)',  defaultTileL: 3, defaultTileW: 0.6, tileUnit: 'ft', price: 120, install: 35 },
  laminate: { name: 'Laminate Flooring',         defaultTileL: 4, defaultTileW: 0.65, tileUnit: 'ft', price: 105, install: 30 },
  custom:   { name: 'Custom Specification',      defaultTileL: 2, defaultTileW: 2, tileUnit: 'ft', price: 180, install: 45 }
};

export const WALL_MATERIAL_PRESETS = {
  acoustic_slats: {
    name: 'Acoustic Slatted Timber (Fluted Oak / Walnut)',
    desc: 'NRC 0.85 sound absorbing PET felt with genuine wood fluted slats.',
    defaultPanelW: 2,
    defaultPanelH: 10,
    panelUnit: 'ft',
    price: 380,
    install: 95
  },
  porcelain_slab: {
    name: 'Large-Format Porcelain / Sintered Stone Slabs',
    desc: '1200×2800mm slim architectural sintered cladding for monolithic presence.',
    defaultPanelW: 4,
    defaultPanelH: 9.2,
    panelUnit: 'ft',
    price: 450,
    install: 120
  },
  microcement: {
    name: 'Venetian Plaster / Seamless Microcement',
    desc: '3-coat hand-burnished mineral finish with protective matte polyurethane.',
    defaultPanelW: 0,
    defaultPanelH: 0,
    panelUnit: 'ft',
    price: 240,
    install: 70
  },
  drywall_partition: {
    name: 'Acoustic Stud Partition & Rockwool Insulation',
    desc: '70mm C-stud steel frame, 50mm acoustic insulation, acoustic plasterboard.',
    defaultPanelW: 4,
    defaultPanelH: 8,
    panelUnit: 'ft',
    price: 190,
    install: 65
  },
  mineral_paint: {
    name: 'Architectural Mineral / Lime Wash Paint',
    desc: 'Breathable, ultra-matte mineral silicate coating (2 coats + primer).',
    defaultPanelW: 0,
    defaultPanelH: 0,
    panelUnit: 'ft',
    price: 85,
    install: 35
  },
  custom: {
    name: 'Custom Wall Specification',
    desc: 'Bespoke architectural wall cladding or partition system.',
    defaultPanelW: 2,
    defaultPanelH: 10,
    panelUnit: 'ft',
    price: 300,
    install: 80
  }
};
