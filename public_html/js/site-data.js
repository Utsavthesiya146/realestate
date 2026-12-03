/**
 * Namma Bhoomi Properties — Flagship Centralized Data & Services Config
 * Fuses Beyot Real Estate Architecture with Construction & Property Management.
 */

window.NAMMA_BHOOMI_DATA = {
  company: {
    name: 'Namma Bhoomi Properties',
    shortName: 'Namma Bhoomi',
    tagline: 'Real Estate, Construction & Property Management in Bengaluru',
    contactPerson: 'Mohan Kumar RA',
    addressLine1: 'Mohan Kumar RA, #36 Mathru Nilaya',
    addressLine2: '1st Main Road, Rajiv Gandhi Nagara, 5th Cross, Laggere, Bangalore - 560 058',
    fullAddress: 'Mohan Kumar RA, #36 Mathru Nilaya, 1st Main Road, Rajiv Gandhi Nagara, 5th Cross, Laggere, Bangalore - 560 058.',
    hours: 'Mon - Sat: 9:30 AM - 7:00 PM',
    phone: '+91-98459-45381',
    phoneHref: 'tel:+919845945381',
    whatsapp: '919845945381',
    email: 'info@nammabhoomiproperties.com',
    website: 'https://nammabhoomiproperties.com',
    logo: 'assets/images/logo.jpg',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Rajiv+Gandhi+Nagara+Laggere+Bangalore+560058&t=&z=15&ie=UTF8&iwloc=&output=embed',
    socials: {
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://x.com/',
      youtube: 'https://www.youtube.com/'
    },
    copyright: 'Copyright © 2026 Namma Bhoomi Properties. All Rights Reserved.'
  },

  heroSlides: [
    {
      id: 'prop-1',
      status: 'Real Estate • Build • Manage',
      label: 'Flagship',
      locality: 'Laggere & Greater Bengaluru',
      title: 'We Build It Right. Find It Smart. Manage It End-to-End.',
      description: 'From clear-title Bengaluru homes and commercial spaces to turnkey residential construction and stress-free NRI property management — one trusted local team.',
      price: '₹ 1,15,00,000',
      priceNote: 'Featured 4 BHK Villa • Free Site Visit',
      area: '2,400 Sq Ft',
      beds: '4 Beds',
      baths: '4 Baths',
      parking: '2 Cars',
      image: 'assets/images/hero-villa-1.jpg',
      ctaText: 'Explore Properties',
      ctaHref: 'properties.html',
      secondaryText: 'Our Services',
      secondaryHref: 'services.html'
    },
    {
      id: 'prop-2',
      status: 'Turnkey Construction',
      label: '01 · Construction',
      locality: 'Bengaluru Residential & Commercial',
      title: 'From Empty Plot to Handover — Built on Schedule.',
      description: 'Independent houses, duplex villas, rental floors, and commercial spaces built with itemised BOQs, branded steel & cement, and daily engineer supervision.',
      price: 'From ₹ 1,750 / Sq Ft',
      priceNote: 'Itemised BOQ & Stage Payments',
      area: 'G to G+3 Builds',
      beds: 'Vastu Ready',
      baths: 'BBMP Guidance',
      parking: 'Stage QC',
      image: 'assets/images/bengaluru-construction.jpg',
      ctaText: 'Construction Services',
      ctaHref: 'services.html#construction-detail',
      secondaryText: 'Estimate Cost',
      secondaryHref: '#calculators'
    },
    {
      id: 'prop-3',
      status: 'Property Management',
      label: '02 · Management',
      locality: 'Ideal for Bengaluru & NRI Owners',
      title: 'Verified Tenants, Timely Rent & Zero Headaches.',
      description: 'Complete tenant onboarding, rent collection, preventive repairs, periodic photo inspection reports, and Khata/tax support from our Laggere office.',
      price: '100% Transparent',
      priceNote: 'Monthly Statements & Photo Reports',
      area: 'Homes & Rentals',
      beds: 'ID Verified',
      baths: 'Rent Tracking',
      parking: 'NRI Care',
      image: 'assets/images/hero-villa-2.jpg',
      ctaText: 'Property Management',
      ctaHref: 'services.html#management-detail',
      secondaryText: 'Book Inspection',
      secondaryHref: 'contact-us.html?intent=Property+Management'
    }
  ],

  flagshipDivisions: [
    {
      code: '01 · CONSTRUCTION',
      title: 'Turnkey Construction',
      summary: 'Independent houses, duplex villas, rental buildings, renovations, and commercial spaces built turnkey with clear itemised costs and engineers on site daily.',
      tags: ['Independent Homes', 'Rental Floors', 'Commercial Builds', 'Renovation & Interiors'],
      image: 'assets/images/bengaluru-construction.jpg',
      ctaText: 'Explore Construction',
      ctaHref: 'services.html#construction-detail'
    },
    {
      code: '02 · PROPERTY MANAGEMENT',
      title: 'Property Management',
      summary: 'We find verified tenants, execute proper agreements, collect rent on time, handle plumbing/electrical repairs, and send regular inspection reports.',
      tags: ['Tenant Screening', 'Rent Collection', 'Maintenance & Repairs', 'NRI Property Care'],
      image: 'assets/images/hero-villa-2.jpg',
      ctaText: 'Explore Management',
      ctaHref: 'services.html#management-detail'
    }
  ],

  /**
   * COMPLETE SERVICES DIRECTORY (8 Services)
   * Includes migrated services + Construction & Property Management added per team update.
   */
  services: [
    {
      id: 'homes-for-sale',
      featured: true,
      badge: 'Core Service',
      icon: 'home',
      title: 'Homes for Sale',
      summary: 'Curated independent houses, duplex villas, gated apartments, and residential sites across Laggere, Rajajinagar, Yeshwanthpur, and Greater Bengaluru.',
      points: [
        'Verified BDA, BBMP & clear-title residential homes',
        'Guided site visits tailored to your budget',
        'End-to-end negotiation & buyer advisory'
      ],
      ctaText: 'Browse Residential',
      ctaHref: 'properties.html?category=Residential'
    },
    {
      id: 'commercial-properties',
      featured: true,
      badge: 'Core Service',
      icon: 'building',
      title: 'Commercial Properties',
      summary: 'High-visibility retail shops, corporate office spaces, commercial buildings, and industrial-corridor investment opportunities built for returns.',
      points: [
        'Prime frontage spaces in business & industrial hubs',
        'Office floors, showrooms & warehouse plots',
        'Yield assessment & lease-ready structuring'
      ],
      ctaText: 'Browse Commercial',
      ctaHref: 'properties.html?category=Commercial'
    },
    {
      id: 'list-your-property',
      featured: true,
      badge: 'Core Service',
      icon: 'clipboard',
      title: 'List Your Property',
      summary: 'Sell or lease faster with dedicated property marketing, verified buyer screening, and transparent transaction coordination from inquiry to registration.',
      points: [
        'Free initial listing & property consultation',
        'Screened, genuine buyers and corporate tenants',
        'Complete support through agreement & handover'
      ],
      ctaText: 'Submit Property',
      ctaHref: 'submit-property.html'
    },
    {
      id: 'construction',
      featured: true,
      badge: 'Core Service',
      icon: 'construction',
      title: 'Construction',
      summary: 'Turnkey residential and commercial building construction across Bengaluru — from architectural planning and structural execution to quality finishing.',
      points: [
        'Custom independent homes, duplexes & commercial builds',
        'Transparent per-sq-ft material & milestone tracking',
        'Vastu-compliant designs, BBMP approvals & site supervision'
      ],
      ctaText: 'Explore Construction',
      ctaHref: 'services.html#construction-detail'
    },
    {
      id: 'property-management',
      featured: true,
      badge: 'Core Service',
      icon: 'management',
      title: 'Property Management',
      summary: 'Dedicated end-to-end management for residential homes, apartments, and commercial assets — ideal for Bengaluru and NRI property owners.',
      points: [
        'Tenant screening, rent collection & lease renewals',
        'Periodic site inspections & preventive maintenance',
        'Utility coordination, property tax & Khata upkeep'
      ],
      ctaText: 'Explore Management',
      ctaHref: 'services.html#management-detail'
    },
    {
      id: 'free-property-appraisals',
      featured: false,
      badge: 'Advisory Service',
      icon: 'chart',
      title: 'Free Property Appraisals',
      summary: 'Accurate market valuation benchmarks, neighborhood price comparisons, and guidance-value insights before you buy, sell, or refinance.',
      points: [
        'Hyper-local Bengaluru micro-market comps',
        'Transparent pricing report with no hidden fees',
        'Actionable sell-vs-hold advisory'
      ],
      ctaText: 'Request Appraisal',
      ctaHref: 'contact-us.html?intent=Appraisal'
    },
    {
      id: 'rental-leasing',
      featured: false,
      badge: 'Advisory Service',
      icon: 'key',
      title: 'Rental & Leasing Solutions',
      summary: 'Reliable residential and commercial leasing support connecting property owners with vetted families, professionals, and commercial tenants.',
      points: [
        'Background-checked tenant placement',
        'Standardized rental & commercial lease drafting',
        'Quick turnaround for vacant units'
      ],
      ctaText: 'View Rentals',
      ctaHref: 'properties.html?status=For+Rent'
    },
    {
      id: 'title-documentation',
      featured: false,
      badge: 'Advisory Service',
      icon: 'shield',
      title: 'Title & Registration Support',
      summary: 'Structured assistance coordinating Khata extracts, Encumbrance Certificates (EC), tax-paid receipts, and Sub-Registrar scheduling.',
      points: [
        'Document readiness checklist before token advance',
        'Coordination with legal & banking loan teams',
        'Smooth sale deed execution & handover'
      ],
      ctaText: 'Speak With Advisor',
      ctaHref: 'contact-us.html?intent=Legal'
    }
  ],

  trustStrip: [
    {
      icon: 'chart',
      title: 'Transparent Pricing',
      description: 'Itemised BOQ estimates, stage-wise payments, and zero hidden brokerage charges.'
    },
    {
      icon: 'shield',
      title: 'Quality You Can Check',
      description: 'Branded cement & steel, clear title checks, and stage-wise engineering audits.'
    },
    {
      icon: 'clipboard',
      title: 'On-Time Handover',
      description: 'Written build schedules and regular photo updates from foundation to keys.'
    },
    {
      icon: 'home',
      title: 'One Point of Contact',
      description: 'One trusted Laggere team to buy, build, renovate, rent, and manage.'
    }
  ],

  processSteps: [
    {
      num: '01',
      title: 'Consult & Site Visit',
      description: 'We visit your plot or property in Bengaluru, inspect documents and bye-laws, and understand your exact budget.'
    },
    {
      num: '02',
      title: 'Plan & Itemised Quote',
      description: 'Receive clear floor plans, BOQs, valuation benchmarks, or a tailored property management scope with zero hidden fees.'
    },
    {
      num: '03',
      title: 'Execute & Photo Updates',
      description: 'Daily engineer supervision or vetted tenant onboarding with transparent quality checks and WhatsApp photo progress.'
    },
    {
      num: '04',
      title: 'Handover & Ongoing Care',
      description: 'Keys, completion documents, or monthly rent statements delivered cleanly — backed by long-term maintenance support.'
    }
  ],

  pillars: [
    {
      step: '01',
      title: "We'll Find You The Perfect Space",
      description: 'Share your preferred Bengaluru locality, family size, or commercial footprint and we shortlist verified properties that match every requirement.',
      ctaText: 'Browse Listings',
      ctaHref: 'properties.html'
    },
    {
      step: '02',
      title: 'We Work With Your Budget',
      description: 'Whether buying your first home, building a duplex, or investing in commercial space, we structure options around real financial comfort.',
      ctaText: 'Find an Advisor',
      ctaHref: 'team.html'
    },
    {
      step: '03',
      title: 'List Your Property & Let Us Do the Rest',
      description: 'From valuation and photography to scheduling qualified visits and managing tenants, our team handles everything for owners.',
      ctaText: 'Register for Free',
      ctaHref: 'submit-property.html'
    }
  ],

  trustFeatures: [
    {
      icon: 'shield',
      title: 'No Hidden Fees',
      description: 'Complete transparency on pricing, construction BOQs, brokerage terms, and registration costs from day one.'
    },
    {
      icon: 'chart',
      title: 'Free Property Appraisals',
      description: 'Complimentary local market valuation so buyers and sellers always transact at fair, informed prices.'
    },
    {
      icon: 'check',
      title: 'Verified Local Listings',
      description: 'Every featured listing is reviewed for title clarity, BBMP/BDA compliance, and neighborhood access.'
    },
    {
      icon: 'search',
      title: 'Build & Manage Under One Roof',
      description: 'Browse homes free, construct turnkey, and hand over ongoing tenant & NRI upkeep to one dependable team.'
    }
  ],

  propertyTypes: [
    {
      name: 'Residential Homes',
      category: 'Residential',
      countLabel: 'Independent Houses & Villas',
      image: 'assets/images/hero-villa-1.jpg'
    },
    {
      name: 'Apartments & Flats',
      category: 'Apartment',
      countLabel: '2 & 3 BHK Gated Homes',
      image: 'assets/images/bengaluru-apartment.jpg'
    },
    {
      name: 'Commercial Spaces',
      category: 'Commercial',
      countLabel: 'Offices, Showrooms & Towers',
      image: 'assets/images/property-commercial-towers.jpg'
    },
    {
      name: 'Plots & Layouts',
      category: 'Plot',
      countLabel: 'BDA / BBMP Approved Sites',
      image: 'assets/images/bengaluru-plot.jpg'
    }
  ],

  properties: [
    {
      id: 'nb-laggere-villa',
      title: 'Mathru Residency 4 BHK Duplex Villa',
      type: 'Residential',
      typeLabel: 'Independent Duplex Villa',
      status: 'For Sale',
      badge: 'Featured',
      price: '₹ 1,15,00,000',
      priceNumeric: 11500000,
      priceUnit: 'Negotiable',
      location: 'Rajiv Gandhi Nagara, Laggere, Bengaluru 560058',
      locality: 'Laggere',
      sqft: 2400,
      beds: 4,
      baths: 4,
      parking: 2,
      agent: 'Mohan Kumar RA',
      posted: 'Featured Listing',
      image: 'assets/images/hero-villa-1.jpg',
      gallery: [
        'assets/images/hero-villa-1.jpg',
        'assets/images/hero-villa-2.jpg',
        'assets/images/property-luxury-pool.jpg'
      ],
      description: 'A well-crafted east-facing 4 BHK independent duplex villa situated near Outer Ring Road connectivity in Laggere. Features granite flooring, modular kitchen cabinetry, teakwood main entrance, covered car parking, and excellent natural ventilation.',
      amenities: [
        'BBMP A-Khata Clear Title',
        'Covered 2-Car Parking',
        'Modular Kitchen & Utility',
        '24/7 Borewell & Cauvery Water',
        'Solar Water Heater Ready',
        'Near Outer Ring Road'
      ],
      yearBuilt: '2025',
      facing: 'East Facing',
      plotSize: '30 × 40 Ft (1,200 Sq Ft Plot)'
    },
    {
      id: 'nb-rajajinagar-residence',
      title: 'Westgate Courtyard Luxury Pool Villa',
      type: 'Residential',
      typeLabel: 'Luxury Villa',
      status: 'For Sale',
      badge: 'Hot Offer',
      price: '₹ 1,85,00,000',
      priceNumeric: 18500000,
      priceUnit: 'All Inclusive',
      location: '2nd Stage, Rajajinagar, Bengaluru 560010',
      locality: 'Rajajinagar',
      sqft: 3150,
      beds: 4,
      baths: 5,
      parking: 2,
      agent: 'Mohan Kumar RA',
      posted: '2 days ago',
      image: 'assets/images/property-luxury-pool.jpg',
      gallery: [
        'assets/images/property-luxury-pool.jpg',
        'assets/images/hero-villa-2.jpg',
        'assets/images/hero-villa-1.jpg'
      ],
      description: 'Architectural contemporary villa offering floor-to-ceiling glazing, private deck terrace, landscaped sit-out, and seamless connectivity to Metro stations, Orion Mall, and premier educational institutions.',
      amenities: [
        'Private Deck & Lawn',
        'Metro Station 5 Mins',
        'Rainwater Harvesting',
        'Power Backup Provision',
        'CCTV Perimeter Security',
        'Home Office Study Room'
      ],
      yearBuilt: '2025',
      facing: 'North Facing',
      plotSize: '40 × 50 Ft (2,000 Sq Ft Plot)'
    },
    {
      id: 'nb-yeshwanthpur-apartments',
      title: 'Namma Horizon 3 BHK Corner Apartment',
      type: 'Apartment',
      typeLabel: 'Gated Apartment',
      status: 'For Sale',
      badge: 'New Listing',
      price: '₹ 89,50,000',
      priceNumeric: 8950000,
      priceUnit: 'Ready to Move',
      location: 'Yeshwanthpur Tumkur Road, Bengaluru 560022',
      locality: 'Yeshwanthpur',
      sqft: 1680,
      beds: 3,
      baths: 3,
      parking: 1,
      agent: 'Kavya Shetty',
      posted: '4 days ago',
      image: 'assets/images/bengaluru-apartment.jpg',
      gallery: [
        'assets/images/bengaluru-apartment.jpg',
        'assets/images/property-urban-residency.jpg',
        'assets/images/hero-villa-2.jpg'
      ],
      description: 'Sunlit corner 3 BHK apartment overlooking landscaped gardens with dual wide balconies, clubhouse access, and direct access to Yeshwanthpur Metro and Goraguntepalya junction.',
      amenities: [
        'Clubhouse & Fitness Studio',
        '24/7 Security & Intercom',
        'Reserved Basement Parking',
        'Children Play Park',
        'Lift & Full DG Backup',
        'OC & CC Received'
      ],
      yearBuilt: '2024',
      facing: 'East Facing',
      plotSize: '1,680 Sq Ft Super Built-up'
    },
    {
      id: 'nb-peenya-commercial',
      title: 'Peenya Trade Square Commercial Floor',
      type: 'Commercial',
      typeLabel: 'Commercial Office',
      status: 'Commercial',
      badge: 'High Yield',
      price: '₹ 2,40,00,000',
      priceNumeric: 24000000,
      priceUnit: '7.4% Est. Yield',
      location: 'Peenya Industrial & Outer Ring Road, Bengaluru 560058',
      locality: 'Peenya / Laggere',
      sqft: 4200,
      beds: 6,
      baths: 4,
      parking: 6,
      agent: 'Raghavendra Gowda',
      posted: '5 days ago',
      image: 'assets/images/property-commercial-towers.jpg',
      gallery: [
        'assets/images/property-commercial-towers.jpg',
        'assets/images/property-glass-office.jpg',
        'assets/images/hero-commercial-3.jpg'
      ],
      description: 'Grade-A commercial floor plate with glass facade frontage, reception lobby, 6 executive cabins, conference room, high-capacity passenger & service lifts, and dedicated visitor parking.',
      amenities: [
        '100% Commercial Conversion',
        '3-Phase High Power Load',
        '6 Reserved Parking Bays',
        'Fire Safety NOC Compliant',
        'High-Speed Lift Access',
        'Main Road Frontage'
      ],
      yearBuilt: '2024',
      facing: 'North-East Corner',
      plotSize: '4,200 Sq Ft Carpet/Built-up'
    },
    {
      id: 'nb-nagarbhavi-plot',
      title: 'Bhoomi Greens Corner Residential Plot',
      type: 'Plot',
      typeLabel: 'Residential Plot',
      status: 'For Sale',
      badge: 'Corner Site',
      price: '₹ 72,00,000',
      priceNumeric: 7200000,
      priceUnit: '₹ 6,000 / Sq Ft',
      location: 'Nagarbhavi 2nd Stage, Bengaluru 560072',
      locality: 'Nagarbhavi',
      sqft: 1200,
      beds: 0,
      baths: 0,
      parking: 2,
      agent: 'Mohan Kumar RA',
      posted: '1 week ago',
      image: 'assets/images/bengaluru-plot.jpg',
      gallery: [
        'assets/images/bengaluru-plot.jpg',
        'assets/images/property-independent-1.jpg'
      ],
      description: 'Ready-for-construction BDA-aligned corner plot in a peaceful developed layout featuring 40-feet concrete roads, underground electrical cabling, avenue trees, and clear A-Khata documentation.',
      amenities: [
        '40 Ft Wide Blacktop Road',
        'Underground Drainage & Power',
        'Ready for Immediate Home Build',
        'Bank Loan Approved (SBI / HDFC)',
        'Clear Mother Deed & EC',
        'Avenue Tree Plantation'
      ],
      yearBuilt: 'Developed Layout',
      facing: 'North-East Corner',
      plotSize: '30 × 40 Ft (1,200 Sq Ft)'
    },
    {
      id: 'nb-malleshwaram-rental',
      title: 'Heritage Boulevard Corporate Retail & Studio',
      type: 'Commercial',
      typeLabel: 'Commercial / Rental',
      status: 'For Rent',
      badge: 'Ready Lease',
      price: '₹ 95,000',
      priceNumeric: 95000,
      priceUnit: '/ month',
      location: 'Sampige Road, Malleshwaram, Bengaluru 560003',
      locality: 'Malleshwaram',
      sqft: 1850,
      beds: 3,
      baths: 2,
      parking: 3,
      agent: 'Raghavendra Gowda',
      posted: '1 week ago',
      image: 'assets/images/property-heritage-commercial.jpg',
      gallery: [
        'assets/images/property-heritage-commercial.jpg',
        'assets/images/property-glass-office.jpg'
      ],
      description: 'Prime showroom and boutique office suite in the heart of Malleshwaram with high footfall, dedicated signage zone, pantry room, and flexible commercial lease terms.',
      amenities: [
        'High-Footfall Main Road',
        'Dedicated Signage Facade',
        'Pantry & Washrooms',
        '3-Phase Power Connection',
        'Long-Term Lease Available',
        'Immediate Possession'
      ],
      yearBuilt: 'Renovated 2024',
      facing: 'West Facing',
      plotSize: '1,850 Sq Ft'
    },
    {
      id: 'nb-hebbal-independent',
      title: 'Gardenia Independent Family Home',
      type: 'Residential',
      typeLabel: 'Independent House',
      status: 'For Sale',
      badge: 'Verified',
      price: '₹ 98,50,000',
      priceNumeric: 9850000,
      priceUnit: 'Clear Title',
      location: 'Hebbal Kempapura, Bengaluru 560024',
      locality: 'Hebbal',
      sqft: 2100,
      beds: 3,
      baths: 3,
      parking: 2,
      agent: 'Kavya Shetty',
      posted: '2 weeks ago',
      image: 'assets/images/property-independent-1.jpg',
      gallery: [
        'assets/images/property-independent-1.jpg',
        'assets/images/property-independent-2.jpg'
      ],
      description: 'Charming family home surrounded by greenery with spacious living and dining zones, sit-out veranda, covered utility deck, and quick Airport Highway & Manyata Tech Park access.',
      amenities: [
        'BBMP Approved Residence',
        'Private Garden Frontage',
        '2 Car Covered Garage',
        'Granite & Wooden Finishes',
        'Airport Road 6 Mins',
        'Peaceful Residential Street'
      ],
      yearBuilt: '2023',
      facing: 'East Facing',
      plotSize: '2,100 Sq Ft Built-up'
    },
    {
      id: 'nb-laggere-rental-home',
      title: 'Laggere Classic 2 BHK Family Residence',
      type: 'Residential',
      typeLabel: 'Family Home',
      status: 'For Rent',
      badge: 'Zero Brokerage',
      price: '₹ 24,000',
      priceNumeric: 24000,
      priceUnit: '/ month',
      location: '5th Cross, Laggere, Bengaluru 560058',
      locality: 'Laggere',
      sqft: 1250,
      beds: 2,
      baths: 2,
      parking: 1,
      agent: 'Suresh Kulkarni',
      posted: '3 days ago',
      image: 'assets/images/property-independent-2.jpg',
      gallery: [
        'assets/images/property-independent-2.jpg',
        'assets/images/property-independent-3.jpg'
      ],
      description: 'Clean, freshly painted 2 BHK ground-and-first-floor residential home in Laggere close to schools, supermarkets, and Outer Ring Road bus & Metro feeder routes.',
      amenities: [
        '24-Hour Water Supply',
        'Two-Wheeler & Car Parking',
        'Wardrobes & Kitchen Storage',
        'Family-Friendly Locality',
        'Close to Peenya Metro',
        'Immediate Move-In'
      ],
      yearBuilt: '2022',
      facing: 'North Facing',
      plotSize: '1,250 Sq Ft'
    },
    {
      id: 'nb-whitefield-tower',
      title: 'Skyline Business Park Corporate Suite',
      type: 'Commercial',
      typeLabel: 'Commercial Suite',
      status: 'Commercial',
      badge: 'Investment',
      price: '₹ 1,65,00,000',
      priceNumeric: 16500000,
      priceUnit: 'Pre-Leased Option',
      location: 'Outer Ring Road Corridor, Bengaluru',
      locality: 'Outer Ring Road',
      sqft: 2850,
      beds: 4,
      baths: 3,
      parking: 4,
      agent: 'Raghavendra Gowda',
      posted: '2 weeks ago',
      image: 'assets/images/property-glass-office.jpg',
      gallery: [
        'assets/images/property-glass-office.jpg',
        'assets/images/commercial-tower-tall.jpg'
      ],
      description: 'Contemporary glass-curtain commercial office suite suited for IT consulting, architectural practices, clinics, and high-return institutional investors.',
      amenities: [
        'Central AC Infrastructure',
        '24/7 Power & Security',
        '4 Dedicated Parking Slots',
        'Glass Conference Bay',
        'High-Speed Fiber Ready',
        'Clean Commercial Khata'
      ],
      yearBuilt: '2024',
      facing: 'East Facing',
      plotSize: '2,850 Sq Ft'
    }
  ],

  agents: [
    {
      name: 'Mohan Kumar RA',
      role: 'Founder & Principal Consultant',
      specialty: 'Residential Homes, Construction & BDA Plots',
      experience: '12+ Years in Bengaluru Real Estate',
      bio: 'Leading Namma Bhoomi Properties from Laggere with honest appraisals, turnkey home construction oversight, and clear-title advisory.',
      phone: '+91-98459-45381',
      email: 'info@nammabhoomiproperties.com',
      image: 'assets/images/agent-1.jpg'
    },
    {
      name: 'Kavya Shetty',
      role: 'Senior Residential Advisor',
      specialty: 'Villas & Gated Apartments',
      experience: '8+ Years Experience',
      bio: 'Specializes in helping homebuyers shortlist ready-to-move apartments and independent villas with verified bank loan approvals.',
      phone: '+91-98459-45381',
      email: 'info@nammabhoomiproperties.com',
      image: 'assets/images/agent-2.jpg'
    },
    {
      name: 'Raghavendra Gowda',
      role: 'Commercial & Construction Lead',
      specialty: 'Commercial Spaces & Turnkey Projects',
      experience: '10+ Years Experience',
      bio: 'Advises business owners and investors on high-yield office floors, retail spaces, and commercial building execution.',
      phone: '+91-98459-45381',
      email: 'info@nammabhoomiproperties.com',
      image: 'assets/images/agent-3.jpg'
    },
    {
      name: 'Suresh Kulkarni',
      role: 'Property Management & Legal Lead',
      specialty: 'Tenant Care, NRI Support & Khata Docs',
      experience: '9+ Years Experience',
      bio: 'Oversees tenant verification, monthly rent statements, preventive maintenance, and smooth Sub-Registrar documentation.',
      phone: '+91-98459-45381',
      email: 'info@nammabhoomiproperties.com',
      image: 'assets/images/agent-4.jpg'
    }
  ],

  testimonials: [
    {
      quote: 'Real Estate Agents You Can Rely On. Transparent market guidance and complete peace of mind throughout the property buying journey.',
      author: 'Estate Digest Feature',
      role: 'Industry Recognition'
    },
    {
      quote: 'Mohan Kumar RA and his team built our G+2 home near Laggere with daily engineer checks and transparent stage billing — zero surprises.',
      author: 'Prakash & Anitha Nair',
      role: 'Homeowners, Laggere Bengaluru'
    },
    {
      quote: 'As an NRI owner living abroad, Namma Bhoomi handles our tenants, repairs, and monthly rent updates seamlessly on WhatsApp.',
      author: 'Venkatesh Murthy',
      role: 'NRI Property Owner, Rajajinagar'
    }
  ],

  ownerGuides: [
    {
      id: 'turnkey-construction-cost-bengaluru',
      tag: 'Construction Guide',
      category: 'Construction',
      date: '28 Nov 2026',
      meta: 'Bengaluru Home Builders • 4 Min Read',
      title: 'How Turnkey Construction Cost & Stage Payments Work in Bengaluru',
      summary: 'Learn how per-square-foot BOQs cover foundation, steel, concrete curing, electrical, and finishing without mid-project surprises.',
      image: 'assets/images/bengaluru-construction.jpg',
      ctaText: 'Read Article',
      ctaHref: 'blogs.html?post=turnkey-construction-cost-bengaluru',
      content: [
        'Building an independent home or rental floor in Bengaluru is one of the biggest financial commitments a family makes. Choosing a clear turnkey contract with an itemised Bill of Quantities (BOQ) protects you from mid-project price escalations.',
        'In a transparent contract, every major material — cement grade, Fe-550D steel brand, electrical cabling, CP fittings, plumbing pipes, waterproofing compounds, and tile allowances — is agreed in writing before excavation starts.',
        'Stage-linked payments ensure you only release funds after verifying physical site milestones: foundation & plinth beam, each roof slab, brickwork, plastering, and finishing. Daily supervisor checks and regular WhatsApp photo updates keep everything accountable.'
      ]
    },
    {
      id: 'tenant-screening-nri-property-care',
      tag: 'NRI & Landlord Care',
      category: 'Property Management',
      date: '22 Nov 2026',
      meta: 'Property Management • 3 Min Read',
      title: 'Tenant Screening, Police Verification & Monthly Upkeep Checklist',
      summary: 'Protect your rental property with proper agreements, move-in photo inventories, and timely maintenance inspections.',
      image: 'assets/images/hero-villa-2.jpg',
      ctaText: 'Read Article',
      ctaHref: 'blogs.html?post=tenant-screening-nri-property-care',
      content: [
        'Finding a reliable tenant matters far more than filling a house quickly. Thorough screening includes government ID verification, employment or business proof, previous landlord reference checks, and local police verification.',
        'A documented move-in inspection checklist with timestamped photographs protects both landlord and tenant at the time of deposit settlement.',
        'For NRI and outstation owners in Bengaluru, having one dependable local team handle rent follow-ups, plumbing/electrical fixes, property tax receipts, and periodic inspections keeps the property earning smoothly without travel.'
      ]
    },
    {
      id: 'bbmp-khata-ec-buyer-checklist',
      tag: 'Buyer Checklist',
      category: 'Buyer Guide',
      date: '15 Nov 2026',
      meta: 'Title & Approvals • 5 Min Read',
      title: 'BDA, BBMP A-Khata & EC Checks Before Paying a Token Advance',
      summary: 'Essential documents every Bengaluru plot, villa, or commercial buyer should verify before signing a sale agreement.',
      image: 'assets/images/bengaluru-plot.jpg',
      ctaText: 'Read Article',
      ctaHref: 'blogs.html?post=bbmp-khata-ec-buyer-checklist',
      content: [
        'Before paying any booking amount for a residential plot, house, or commercial asset in Bengaluru, verify the complete chain of title deeds (Mother Deed to current Sale Deed), latest Encumbrance Certificate (EC), and up-to-date property tax paid receipts.',
        'Confirm whether the property carries BDA, BBMP A-Khata, or proper conversion/sanction approvals matching the physical built-up measurements and road width.',
        'At Namma Bhoomi Properties, our Laggere advisory team reviews document checklists upfront and coordinates with bank legal teams so buyers proceed with total clarity and zero hidden surprises.'
      ]
    }
  ],

  faqs: [
    {
      q: 'How much does home construction cost per sq ft in Bengaluru?',
      a: 'Standard residential construction typically starts around ₹1,750/sq ft, while premium and luxury turnkey packages range from ₹2,100 to ₹2,550+/sq ft depending on architectural design, elevation, and finishes. After a free site visit, we provide an itemised BOQ with exact material brands.'
    },
    {
      q: 'How do payments work during turnkey construction?',
      a: 'Payments are strictly linked to completed construction milestones — such as excavation/foundation, plinth beam, each roof slab, brickwork, plastering, and finishing. You only pay after inspecting completed stage work.'
    },
    {
      q: 'Do you manage properties for NRI and out-of-station owners?',
      a: 'Yes. We provide complete property management across Bengaluru including tenant finding, ID & employment verification, rental agreements, monthly rent tracking, plumbing/electrical repairs, property tax coordination, and periodic photo inspection reports.'
    },
    {
      q: 'Do you charge hidden brokerage or appraisal fees?',
      a: 'No. We offer free initial property appraisals and site consultations, with clear written brokerage, construction, or management terms shared upfront before any engagement.'
    },
    {
      q: 'Can you help verify Khata, EC, and BBMP plan approvals?',
      a: 'Yes. Our team assists with architectural/structural drawings, plan sanction guidance, Khata extract reviews, Encumbrance Certificate checks, and coordination up to registration.'
    }
  ],

  gallery: [
    {
      title: 'Turnkey Structural Construction — Bengaluru',
      category: 'Construction',
      image: 'assets/images/bengaluru-construction.jpg'
    },
    {
      title: 'Modern Duplex Elevation — Laggere',
      category: 'Residential',
      image: 'assets/images/hero-villa-1.jpg'
    },
    {
      title: 'Contemporary Courtyard Villa',
      category: 'Residential',
      image: 'assets/images/hero-villa-2.jpg'
    },
    {
      title: 'Commercial Corporate Plaza',
      category: 'Commercial',
      image: 'assets/images/hero-commercial-3.jpg'
    },
    {
      title: 'Bengaluru Gated Residency',
      category: 'Residential',
      image: 'assets/images/bengaluru-apartment.jpg'
    },
    {
      title: 'Premium Developed Residential Layout',
      category: 'Plots',
      image: 'assets/images/bengaluru-plot.jpg'
    },
    {
      title: 'Evening Luxury Pool Residence',
      category: 'Residential',
      image: 'assets/images/property-luxury-pool.jpg'
    },
    {
      title: 'Glass Curtain Business Towers',
      category: 'Commercial',
      image: 'assets/images/property-commercial-towers.jpg'
    },
    {
      title: 'High-Rise Corporate Facade',
      category: 'Commercial',
      image: 'assets/images/property-glass-office.jpg'
    }
  ]
};

window.NAMMA_BHOOMI_DEFAULTS = JSON.parse(JSON.stringify(window.NAMMA_BHOOMI_DATA));

try {
  if (typeof localStorage !== 'undefined') {
    const savedCms = localStorage.getItem('nb_cms_data');
    if (savedCms) {
      const parsed = JSON.parse(savedCms);
      if (parsed && typeof parsed === 'object') {
        Object.keys(parsed).forEach(key => {
          if (key === 'company' && parsed.company) {
            window.NAMMA_BHOOMI_DATA.company = Object.assign({}, window.NAMMA_BHOOMI_DATA.company, parsed.company);
          } else if (Array.isArray(parsed[key])) {
            window.NAMMA_BHOOMI_DATA[key] = parsed[key];
          }
        });
      }
    }
  }
} catch (_) {
  // Ignore invalid or restricted storage
}
