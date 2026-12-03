/**
 * Namma Bhoomi Properties — Flagship Beyot + Brand Navy UI Controller
 */
(function () {
  const DATA = window.NAMMA_BHOOMI_DATA;
  if (!DATA) return;

  const STORAGE_FAVS = 'nb_favorites';
  const STORAGE_COMPARE = 'nb_compare';

  const ICONS = {
    phone: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    pin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    building: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>',
    clipboard: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>',
    servicesGrid: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="14" rx="1.5"/><rect width="7" height="7" x="3" y="14" rx="1.5"/></svg>',
    chart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
    key: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/></svg>',
    shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    construction: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6h0"/><path d="M14 6h0a6 6 0 0 1 6 6v3"/></svg>',
    management: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    area: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 3H3v18h18V3z"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>',
    bed: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>',
    bath: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><line x1="2" x2="22" y1="12" y2="12"/><line x1="7" x2="7" y1="19" y2="21"/><line x1="17" x2="17" y1="19" y2="21"/></svg>',
    car: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>',
    heart: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    compare: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>',
    user: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    arrowRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    chevronDown: '<svg class="nav-link-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    whatsapp: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12.03 2a10 10 0 0 0-8.57 15.16L2 22l5-1.31A10 10 0 1 0 12.03 2Zm5.8 14.12c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.73-.64-3.04-1.31-5.02-4.38-5.17-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.27-.3.6-.38.8-.38h.58c.18 0 .43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.17 1.4Z"/></svg>',
    chevronUp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m18 15-6-6-6 6"/></svg>',
    facebook: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    instagram: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>',
    twitter: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4l16 16M20 4 4 20"/></svg>',
    youtube: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>'
  };

  function normalizeSocialUrl(val) {
    const raw = String(val ?? '').trim();
    if (!raw) return '';
    if (raw === '#') return '#';
    if (/^(https?:|mailto:|tel:|\/)/i.test(raw)) return raw;
    return `https://${raw}`;
  }

  function escapeAttr(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function buildSocialHtml(itemClass) {
    const s = (DATA.company && DATA.company.socials) || {};
    const items = [
      { key: 'facebook', label: 'Facebook', url: normalizeSocialUrl(s.facebook) },
      { key: 'instagram', label: 'Instagram', url: normalizeSocialUrl(s.instagram) },
      { key: 'twitter', label: 'X (Twitter)', url: normalizeSocialUrl(s.twitter) },
      { key: 'youtube', label: 'YouTube', url: normalizeSocialUrl(s.youtube) }
    ].filter(i => i.url);
    return items
      .map(i => {
        if (i.url === '#') {
          return `<a href="#" class="${itemClass}" data-social-placeholder="1" aria-label="${i.label}" title="${i.label}">${ICONS[i.key]}</a>`;
        }
        return `<a href="${escapeAttr(i.url)}" target="_blank" rel="noopener noreferrer" class="${itemClass}" aria-label="${i.label}" title="${i.label}">${ICONS[i.key]}</a>`;
      })
      .join('');
  }

  function getStoredIds(key) {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); }
    catch (_) { return []; }
  }

  function setStoredIds(key, ids) {
    try { localStorage.setItem(key, JSON.stringify(ids)); }
    catch (_) { /* Ignore quota issues */ }
  }

  function currentPageName() {
    const cleanPath = window.location.pathname.replace(/\/+$/, '');
    const seg = (cleanPath.split('/').pop() || 'index.html').toLowerCase();
    return seg.endsWith('.html') ? seg : `${seg}.html`;
  }

  function renderGlobalChrome() {
    const page = currentPageName();
    const favCount = getStoredIds(STORAGE_FAVS).length;
    const navItems = [
      { label: 'Home', href: 'index.html' },
      { label: 'About Us', href: 'about-us.html' },
      { label: 'Services', href: 'services.html', dropdown: true },
      { label: 'Gallery', href: 'gallery.html' },
      { label: 'Blogs', href: 'blogs.html' },
      { label: 'Contact Us', href: 'contact-us.html' }
    ];

    const topBarHost = document.getElementById('global-header');
    if (topBarHost) {
      const linksHtml = navItems
        .map(item => {
          const isServiceChild = page === 'properties.html' || page === 'property-details.html' || page === 'submit-property.html';
          const isActive = page === item.href || (item.dropdown && isServiceChild);
          if (item.dropdown) {
            return `
              <li class="nav-dropdown">
                <a href="${item.href}" class="nav-link ${isActive ? 'active' : ''}">${item.label} ${ICONS.chevronDown}</a>
                <div class="nav-dropdown-menu">
                  <a href="services.html#construction-detail" class="nav-dd-item">
                    <span class="nav-dd-ic">${ICONS.construction}</span>
                    <span class="nav-dd-copy"><strong>Construction</strong><span class="nav-dd-desc">Homes, villas &amp; commercial builds, turnkey</span></span>
                  </a>
                  <a href="services.html#management-detail" class="nav-dd-item">
                    <span class="nav-dd-ic">${ICONS.management}</span>
                    <span class="nav-dd-copy"><strong>Property Management</strong><span class="nav-dd-desc">Tenants, rent, repairs &amp; NRI care</span></span>
                  </a>
                  <a href="properties.html" class="nav-dd-item">
                    <span class="nav-dd-ic">${ICONS.home}</span>
                    <span class="nav-dd-copy"><strong>Properties &amp; Listings</strong><span class="nav-dd-desc">Homes for sale, commercial spaces &amp; plots</span></span>
                  </a>
                  <a href="submit-property.html" class="nav-dd-item">
                    <span class="nav-dd-ic">${ICONS.key}</span>
                    <span class="nav-dd-copy"><strong>List Your Property</strong><span class="nav-dd-desc">Free property appraisal &amp; verified buyers</span></span>
                  </a>
                  <a href="services.html" class="nav-dd-item">
                    <span class="nav-dd-ic">${ICONS.servicesGrid}</span>
                    <span class="nav-dd-copy"><strong>All 8 Services</strong><span class="nav-dd-desc">Full real estate &amp; advisory catalog</span></span>
                  </a>
                </div>
              </li>
            `;
          }
          return `<li><a href="${item.href}" class="nav-link ${isActive ? 'active' : ''}">${item.label}</a></li>`;
        })
        .join('');

      const mobileLinksHtml = navItems
        .map(item => {
          const isServiceChild = page === 'properties.html' || page === 'property-details.html' || page === 'submit-property.html';
          const isActive = page === item.href || (item.dropdown && isServiceChild);
          return `<li><a href="${item.href}" class="${isActive ? 'active' : ''}">${item.label}</a></li>`;
        })
        .join('') + '<li><a href="properties.html">Properties &amp; Listings</a></li>';

      topBarHost.innerHTML = `
        <div class="top-bar">
          <div class="container top-bar-inner">
            <div class="top-bar-info">
              <a class="top-bar-item" href="${DATA.company.phoneHref}">${ICONS.phone}<span>${DATA.company.phone}</span></a>
              <a class="top-bar-item top-bar-item-email" href="mailto:${DATA.company.email}">${ICONS.mail}<span>${DATA.company.email}</span></a>
              <span class="top-bar-item top-bar-hours">${ICONS.clock}<span>${DATA.company.hours}</span></span>
            </div>
            <div class="top-bar-actions">
              <div class="topbar-socials">${buildSocialHtml('')}</div>
              <a href="properties.html?favorites=1" class="top-bar-link" id="fav-header-link">
                ${ICONS.heart} <span>Saved</span> <span class="badge-count" id="fav-count-badge">${favCount}</span>
              </a>
            </div>
          </div>
        </div>
        <header class="site-header" id="site-header-bar">
          <div class="container header-inner">
            <a href="index.html" class="brand-logo" aria-label="${DATA.company.name}">
              <img src="${DATA.company.logo}" alt="${DATA.company.name} Logo" class="brand-logo-img" />
              <div class="brand-logo-text">
                <span class="brand-name">Namma <span>Bhoomi</span></span>
                <span class="brand-sub">Properties • Bengaluru</span>
              </div>
            </a>
            <nav class="main-nav" aria-label="Primary Navigation">
              <ul class="nav-list">${linksHtml}</ul>
            </nav>
            <a href="contact-us.html" class="btn btn-primary btn-sm header-cta">Get Free Quote</a>
            <button type="button" class="mobile-menu-toggle" id="mobile-menu-btn" aria-label="Toggle Menu" aria-expanded="false">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
            </button>
          </div>
          <div class="mobile-nav-drawer" id="mobile-nav-drawer">
            <ul class="mobile-nav-list">${mobileLinksHtml}</ul>
            <a href="contact-us.html" class="btn btn-primary" style="width:100%">Get Free Quote</a>
          </div>
        </header>
      `;

      const menuBtn = document.getElementById('mobile-menu-btn');
      const drawer = document.getElementById('mobile-nav-drawer');
      if (menuBtn && drawer) {
        menuBtn.addEventListener('click', () => {
          const open = drawer.classList.toggle('open');
          menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
      }

      const hdrBar = document.getElementById('site-header-bar');
      if (hdrBar) {
        window.addEventListener('scroll', () => {
          hdrBar.classList.toggle('scrolled', window.scrollY > 12);
        }, { passive: true });
      }
    }

    const footerHost = document.getElementById('global-footer');
    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="site-footer">
          <div class="container footer-grid">
            <div>
              <a href="index.html" class="brand-logo" style="margin-bottom:16px">
                <img src="${DATA.company.logo}" alt="${DATA.company.name}" class="brand-logo-img" />
                <div class="brand-logo-text">
                  <span class="brand-name" style="color:#fff">Namma <span>Bhoomi</span></span>
                  <span class="brand-sub">Properties</span>
                </div>
              </a>
              <p style="color:#C1C5DB;line-height:1.7">
                We build homes the way we would build our own, verify clear titles for buyers &amp; investors, and look after properties long after handover across Bengaluru.
              </p>
              <div class="social-links">${buildSocialHtml('social-icon-btn')}</div>
            </div>
            <div>
              <h4 class="footer-widget-title">Explore</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about-us.html">About Us</a></li>
                <li><a href="services.html">Services</a></li>
                <li><a href="properties.html">Properties &amp; Listings</a></li>
                <li><a href="gallery.html">Gallery</a></li>
                <li><a href="blogs.html">Blogs &amp; Insights</a></li>
                <li><a href="contact-us.html">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-widget-title">Our Services</h4>
              <ul class="footer-links">
                ${DATA.services.map(s => `<li><a href="services.html#${s.id}">${s.title}</a></li>`).join('')}
              </ul>
            </div>
            <div>
              <h4 class="footer-widget-title">Reach Us</h4>
              <div class="footer-contact-row">${ICONS.pin}<span>${DATA.company.fullAddress}</span></div>
              <div class="footer-contact-row">${ICONS.phone}<a href="${DATA.company.phoneHref}">${DATA.company.phone}</a></div>
              <div class="footer-contact-row">${ICONS.mail}<a href="mailto:${DATA.company.email}">${DATA.company.email}</a></div>
              <div class="footer-contact-row">${ICONS.clock}<span>${DATA.company.hours}</span></div>
              <a href="submit-property.html" class="btn btn-primary btn-sm" style="margin-top:8px">List Your Property</a>
            </div>
          </div>
          <div class="footer-bottom">
            <div class="container footer-bottom-inner">
              <span>${DATA.company.copyright}</span>
              <span class="footer-credit">
                Designed &amp; Developed with
                <svg class="footer-heart" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                by <a href="https://webhostingbaba.com/" target="_blank" rel="noopener noreferrer" class="footer-credit-link">HostingBaba</a>
              </span>
            </div>
          </div>
        </footer>
        <div class="compare-bar" id="compare-bar">
          <div class="compare-bar-inner">
            <div id="compare-bar-text" style="font-size:14px;font-weight:600">Compare Properties (0/3 selected)</div>
            <div style="display:flex;gap:10px">
              <button type="button" class="btn btn-primary btn-sm" id="open-compare-modal">Compare Now</button>
              <button type="button" class="btn btn-outline-white btn-sm" id="clear-compare-btn">Clear</button>
            </div>
          </div>
        </div>
        <div class="modal-backdrop" id="compare-modal">
          <div class="modal-dialog">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
              <h3 style="margin:0">Property Comparison</h3>
              <button type="button" class="btn btn-dark btn-sm" id="close-compare-modal">Close</button>
            </div>
            <div id="compare-modal-body"></div>
          </div>
        </div>
        <div class="floating-actions">
          <a class="float-btn float-whatsapp" href="https://wa.me/${DATA.company.whatsapp}?text=Hello%20Namma%20Bhoomi%20Properties,%20I%20would%20like%20assistance." target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
            ${ICONS.whatsapp}
          </a>
          <button type="button" class="float-btn float-top" id="back-to-top" aria-label="Back to top">
            ${ICONS.chevronUp}
          </button>
        </div>
      `;

      initCompareAndFloating();
    }
  }

  function initCompareAndFloating() {
    const topBtn = document.getElementById('back-to-top');
    if (topBtn) {
      window.addEventListener('scroll', () => topBtn.classList.toggle('visible', window.scrollY > 360), { passive: true });
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    const modal = document.getElementById('compare-modal');
    const openBtn = document.getElementById('open-compare-modal');
    const closeBtn = document.getElementById('close-compare-modal');
    const clearBtn = document.getElementById('clear-compare-btn');

    if (openBtn && modal) {
      openBtn.addEventListener('click', () => {
        const ids = getStoredIds(STORAGE_COMPARE);
        const items = DATA.properties.filter(p => ids.includes(p.id));
        const body = document.getElementById('compare-modal-body');
        if (!items.length) return;
        body.innerHTML = `
          <div style="overflow-x:auto">
            <table class="compare-table">
              <tr><th>Property</th>${items.map(p => `<td><strong>${p.title}</strong></td>`).join('')}</tr>
              <tr><th>Price</th>${items.map(p => `<td style="color:var(--beyot-accent);font-weight:700">${p.price}</td>`).join('')}</tr>
              <tr><th>Status</th>${items.map(p => `<td>${p.status}</td>`).join('')}</tr>
              <tr><th>Type</th>${items.map(p => `<td>${p.typeLabel}</td>`).join('')}</tr>
              <tr><th>Locality</th>${items.map(p => `<td>${p.locality}</td>`).join('')}</tr>
              <tr><th>Area</th>${items.map(p => `<td>${p.sqft.toLocaleString()} Sq Ft</td>`).join('')}</tr>
              <tr><th>Beds / Cabins</th>${items.map(p => `<td>${p.beds || 'Open Plot'}</td>`).join('')}</tr>
              <tr><th>Bathrooms</th>${items.map(p => `<td>${p.baths || 'A-Khata'}</td>`).join('')}</tr>
              <tr><th>Parking</th>${items.map(p => `<td>${p.parking}</td>`).join('')}</tr>
              <tr><th>Action</th>${items.map(p => `<td><a href="property-details.html?id=${p.id}" class="btn btn-primary btn-sm">View Details</a></td>`).join('')}</tr>
            </table>
          </div>
        `;
        modal.classList.add('open');
      });
    }
    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => modal.classList.remove('open'));
      modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => { setStoredIds(STORAGE_COMPARE, []); refreshActionStates(); });
    }
    refreshActionStates();
  }

  function refreshActionStates() {
    const favs = getStoredIds(STORAGE_FAVS);
    const cmp = getStoredIds(STORAGE_COMPARE);
    const favBadge = document.getElementById('fav-count-badge');
    if (favBadge) favBadge.textContent = String(favs.length);
    document.querySelectorAll('[data-fav-id]').forEach(btn => btn.classList.toggle('active', favs.includes(btn.getAttribute('data-fav-id'))));
    document.querySelectorAll('[data-compare-id]').forEach(btn => btn.classList.toggle('active', cmp.includes(btn.getAttribute('data-compare-id'))));
    const bar = document.getElementById('compare-bar');
    const txt = document.getElementById('compare-bar-text');
    if (bar && txt) {
      bar.classList.toggle('visible', cmp.length > 0);
      txt.textContent = `Compare Properties (${cmp.length}/3 selected)`;
    }
  }

  function buildPropertyCard(p, listMode) {
    const bedsLabel = p.type === 'Commercial' ? `${p.beds} Cabins` : (p.beds > 0 ? `${p.beds} Beds` : 'Corner Plot');
    const bathsLabel = p.baths > 0 ? `${p.baths} Baths` : 'A-Khata';
    return `
      <article class="property-card reveal ${listMode ? 'list-view' : ''}">
        <div class="property-thumb">
          <a href="property-details.html?id=${p.id}"><img src="${p.image}" alt="${p.title}" loading="lazy" /></a>
          <div class="property-badge-left"><span class="ribbon-tag">${p.badge}</span></div>
          <div class="property-badge-right"><span class="ribbon-status">${p.status}</span></div>
          <div class="property-actions-overlay">
            <button type="button" class="card-icon-btn" data-fav-id="${p.id}" title="Save to Favorites" aria-label="Save property">${ICONS.heart}</button>
            <button type="button" class="card-icon-btn" data-compare-id="${p.id}" title="Add to Compare" aria-label="Compare property">${ICONS.compare}</button>
          </div>
        </div>
        <div class="property-body">
          <div class="property-type-label">${p.typeLabel}</div>
          <h3 class="property-title"><a href="property-details.html?id=${p.id}">${p.title}</a></h3>
          <div class="property-price-row">
            <span class="property-price">${p.price}</span>
            <span class="property-price-unit">${p.priceUnit}</span>
          </div>
          <div class="property-location">${ICONS.pin}<span>${p.location}</span></div>
          ${listMode ? `<p style="font-size:14px;color:var(--beyot-muted);margin-bottom:12px">${p.description}</p>` : ''}
          <div class="property-agent-row">
            <span>${ICONS.user} ${p.agent}</span>
            <span>${p.posted}</span>
          </div>
          <div class="property-info-bar">
            <div class="property-info-item">${ICONS.area}<span>${p.sqft.toLocaleString()} Sq Ft</span></div>
            <div class="property-info-item">${ICONS.bed}<span>${bedsLabel}</span></div>
            <div class="property-info-item">${ICONS.bath}<span>${bathsLabel}</span></div>
            <div class="property-info-item">${ICONS.car}<span>${p.parking} Park</span></div>
          </div>
        </div>
      </article>
    `;
  }

  function bindCardActionClicks(container) {
    if (!container) return;
    container.addEventListener('click', e => {
      const favBtn = e.target.closest('[data-fav-id]');
      if (favBtn) {
        const id = favBtn.getAttribute('data-fav-id');
        let favs = getStoredIds(STORAGE_FAVS);
        favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
        setStoredIds(STORAGE_FAVS, favs);
        refreshActionStates();
      }
      const cmpBtn = e.target.closest('[data-compare-id]');
      if (cmpBtn) {
        const id = cmpBtn.getAttribute('data-compare-id');
        let cmp = getStoredIds(STORAGE_COMPARE);
        if (cmp.includes(id)) cmp = cmp.filter(x => x !== id);
        else if (cmp.length < 3) cmp = [...cmp, id];
        else cmp = [...cmp.slice(1), id];
        setStoredIds(STORAGE_COMPARE, cmp);
        refreshActionStates();
      }
    });
  }

  function renderServices(targetId, limit) {
    const host = document.getElementById(targetId);
    if (!host) return;
    const list = limit ? DATA.services.slice(0, limit) : DATA.services;
    host.innerHTML = list
      .map(s => `
        <article class="service-card reveal ${s.featured ? 'featured-service' : ''}" id="${s.id}">
          <div>
            <div class="service-top-row">
              <div class="service-icon-box">${ICONS[s.icon] || ICONS.home}</div>
              <span class="service-tag">${s.badge}</span>
            </div>
            <h3>${s.title}</h3>
            <p>${s.summary}</p>
            <ul class="service-points">
              ${s.points.map(pt => `<li>${ICONS.check}<span>${pt}</span></li>`).join('')}
            </ul>
          </div>
          <a href="${s.ctaHref}" class="service-link">${s.ctaText} ${ICONS.arrowRight}</a>
        </article>
      `)
      .join('');
  }

  function initHeroSlider() {
    const host = document.getElementById('hero-slider');
    if (!host) return;
    const slidesHtml = DATA.heroSlides
      .map((s, idx) => `
        <div class="hero-slide ${idx === 0 ? 'active' : ''}" data-slide="${idx}">
          <img src="${s.image}" alt="${s.title}" class="hero-slide-bg" />
          <div class="hero-slide-overlay">
            <div class="container hero-grid">
              <div class="hero-card">
                <div class="hero-card-meta">
                  <span class="hero-status-pill">${s.status}</span>
                  <span class="hero-location-tag">${ICONS.pin} ${s.locality}</span>
                </div>
                <h1>${s.title}</h1>
                <p>${s.description}</p>
                <div class="hero-price-row">
                  <span class="hero-price">${s.price}</span>
                  <span class="hero-price-note">${s.priceNote}</span>
                </div>
                <div class="hero-card-footer">
                  <a href="${s.ctaHref}" class="btn btn-primary">${s.ctaText} ${ICONS.arrowRight}</a>
                  <a href="${s.secondaryHref}" class="btn btn-outline-white">${s.secondaryText}</a>
                </div>
                <div class="hero-specs-strip">
                  <span>${ICONS.area} ${s.area}</span>
                  <span>${ICONS.bed} ${s.beds}</span>
                  <span>${ICONS.bath} ${s.baths}</span>
                  <span>${ICONS.car} ${s.parking}</span>
                </div>
              </div>
              <aside class="hero-talk-card">
                <h3>Talk to our team</h3>
                <p class="sub">Free site visit &amp; property appraisal in Bengaluru. Same-day response.</p>
                <div class="talk-row">
                  <span class="talk-row-ic">${ICONS.phone}</span>
                  <div><small>Call Directly</small><a href="${DATA.company.phoneHref}">${DATA.company.phone}</a></div>
                </div>
                <div class="talk-row">
                  <span class="talk-row-ic">${ICONS.mail}</span>
                  <div><small>Email</small><a href="mailto:${DATA.company.email}">${DATA.company.email}</a></div>
                </div>
                <div class="talk-row">
                  <span class="talk-row-ic">${ICONS.pin}</span>
                  <div><small>Visit Office</small><span>Rajiv Gandhi Nagara, Laggere, Bangalore 560058</span></div>
                </div>
                <a href="contact-us.html" class="btn btn-primary" style="width:100%;margin-top:14px">Book Free Site Visit ${ICONS.arrowRight}</a>
              </aside>
            </div>
          </div>
        </div>
      `)
      .join('');

    const dotsHtml = DATA.heroSlides
      .map((_, idx) => `<button type="button" class="hero-dot ${idx === 0 ? 'active' : ''}" data-dot="${idx}" aria-label="Slide ${idx + 1}"></button>`)
      .join('');

    host.innerHTML = `
      <div class="hero-slides">${slidesHtml}</div>
      <button type="button" class="hero-nav-btn hero-prev" id="hero-prev" aria-label="Previous Slide">‹</button>
      <button type="button" class="hero-nav-btn hero-next" id="hero-next" aria-label="Next Slide">›</button>
      <div class="hero-dots">${dotsHtml}</div>
    `;

    let current = 0;
    const slides = host.querySelectorAll('.hero-slide');
    const dots = host.querySelectorAll('.hero-dot');
    function go(idx) {
      current = (idx + slides.length) % slides.length;
      slides.forEach((el, i) => el.classList.toggle('active', i === current));
      dots.forEach((el, i) => el.classList.toggle('active', i === current));
    }
    host.querySelector('#hero-prev').addEventListener('click', () => go(current - 1));
    host.querySelector('#hero-next').addEventListener('click', () => go(current + 1));
    dots.forEach(d => d.addEventListener('click', () => go(Number(d.getAttribute('data-dot')))));
    setInterval(() => go(current + 1), 7000);
  }

  function initDualCalculators() {
    initEmiCalculator();

    // Switch between EMI & Construction Estimator tabs
    document.querySelectorAll('.calc-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-calc');
        document.querySelectorAll('.calc-tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(target)?.classList.add('active');
      });
    });

    const cForm = document.getElementById('const-form');
    if (cForm) {
      const updateConst = () => {
        const area = parseFloat(document.getElementById('const-area')?.value) || 1200;
        const floors = parseFloat(document.getElementById('const-floors')?.value) || 2;
        const pkg = parseFloat(document.getElementById('const-pkg')?.value) || 2100;
        const builtUp = Math.round(area * floors * 0.85);
        const total = builtUp * pkg;
        const out = document.getElementById('const-cost-output');
        const sub = document.getElementById('const-area-output');
        if (out) out.textContent = `₹ ${total.toLocaleString('en-IN')}`;
        if (sub) sub.textContent = `Est. Built-up Area: ${builtUp.toLocaleString('en-IN')} Sq Ft @ ₹ ${pkg.toLocaleString('en-IN')}/sq ft`;
      };
      cForm.addEventListener('submit', e => { e.preventDefault(); updateConst(); });
      cForm.querySelectorAll('input, select').forEach(el => el.addEventListener('input', updateConst));
      cForm.querySelectorAll('select').forEach(el => el.addEventListener('change', updateConst));
      updateConst();
    }
  }

  function initEmiCalculator() {
    const form = document.getElementById('emi-form');
    if (!form) return;
    const calc = () => {
      const price = parseFloat(document.getElementById('emi-price')?.value) || 8500000;
      const downPct = parseFloat(document.getElementById('emi-down')?.value) || 20;
      const years = parseFloat(document.getElementById('emi-years')?.value) || 20;
      const rate = parseFloat(document.getElementById('emi-rate')?.value) || 8.5;
      const principal = Math.max(0, price * (1 - downPct / 100));
      const r = rate / 12 / 100;
      const n = years * 12;
      const emi = r > 0 ? (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : principal / n;
      const out = document.getElementById('emi-monthly-output');
      const loanOut = document.getElementById('emi-loan-output');
      if (out) out.textContent = `₹ ${Math.round(emi).toLocaleString('en-IN')} / mo`;
      if (loanOut) loanOut.textContent = `Loan Amount: ₹ ${Math.round(principal).toLocaleString('en-IN')}`;
    };
    form.addEventListener('submit', e => { e.preventDefault(); calc(); });
    form.querySelectorAll('input').forEach(inp => inp.addEventListener('input', calc));
    calc();
  }

  function initHomePage() {
    if (document.getElementById('hero-slider')) initHeroSlider();

    // Flagship Divisions Split Spotlight
    const flagshipHost = document.getElementById('home-flagship-split');
    if (flagshipHost) {
      flagshipHost.innerHTML = DATA.flagshipDivisions
        .map(d => `
          <article class="flagship-card reveal">
            <div class="flagship-media">
              <img src="${d.image}" alt="${d.title}" loading="lazy" />
              <span class="flagship-num">${d.code}</span>
            </div>
            <div class="flagship-body">
              <h3>${d.title}</h3>
              <p>${d.summary}</p>
              <div class="flagship-tags">${d.tags.map(t => `<span>${t}</span>`).join('')}</div>
              <div class="flagship-footer">
                <a href="${d.ctaHref}" class="service-link" style="padding-top:0;border-top:0">${d.ctaText} ${ICONS.arrowRight}</a>
                <a href="contact-us.html?intent=${encodeURIComponent(d.title)}" class="btn btn-primary btn-sm">Get Free Quote</a>
              </div>
            </div>
          </article>
        `)
        .join('');
    }

    // All 8 Services
    renderServices('home-services-grid');

    // Trust Strip
    const stripHost = document.getElementById('home-trust-strip');
    if (stripHost) {
      stripHost.innerHTML = DATA.trustStrip
        .map(t => `
          <div class="trust-strip-item reveal">
            <div class="trust-strip-ic">${ICONS[t.icon] || ICONS.shield}</div>
            <div><h4>${t.title}</h4><p>${t.description}</p></div>
          </div>
        `)
        .join('');
    }

    // Search Bar
    const searchForm = document.getElementById('home-search-form');
    let activeStatus = 'All';
    document.querySelectorAll('#home-search-tabs .search-status-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#home-search-tabs .search-status-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeStatus = tab.getAttribute('data-status') || 'All';
      });
    });
    if (searchForm) {
      searchForm.addEventListener('submit', e => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (activeStatus && activeStatus !== 'All') params.set('status', activeStatus);
        const q = document.getElementById('home-q')?.value?.trim();
        const cat = document.getElementById('home-type')?.value;
        const budget = document.getElementById('home-budget')?.value;
        if (q) params.set('q', q);
        if (cat && cat !== 'All') params.set('category', cat);
        if (budget && budget !== 'All') params.set('maxPrice', budget);
        window.location.href = `properties.html${params.toString() ? '?' + params.toString() : ''}`;
      });
    }

    // Properties Grid
    const homePropsHost = document.getElementById('home-properties-grid');
    if (homePropsHost) {
      homePropsHost.innerHTML = DATA.properties.slice(0, 6).map(p => buildPropertyCard(p, false)).join('');
      bindCardActionClicks(homePropsHost);
      refreshActionStates();
    }

    // Property Types
    const typesHost = document.getElementById('home-property-types');
    if (typesHost) {
      typesHost.innerHTML = DATA.propertyTypes
        .map(t => {
          const count = DATA.properties.filter(p => p.type === t.category).length;
          return `
            <a href="properties.html?category=${encodeURIComponent(t.category)}" class="property-type-card reveal">
              <img src="${t.image}" alt="${t.name}" loading="lazy" />
              <div class="property-type-info">
                <h3>${t.name}</h3>
                <span>${count} Listed • ${t.countLabel}</span>
              </div>
            </a>
          `;
        })
        .join('');
    }

    // Trust Features inside Dual Calculator Section
    const trustHost = document.getElementById('home-trust-grid');
    if (trustHost) {
      trustHost.innerHTML = DATA.trustFeatures
        .map(tf => `
          <div class="trust-box">
            <div class="trust-box-icon">${ICONS[tf.icon] || ICONS.shield}</div>
            <h4>${tf.title}</h4>
            <p>${tf.description}</p>
          </div>
        `)
        .join('');
    }

    initDualCalculators();

    // 4-Step Process
    const processHost = document.getElementById('home-process-grid');
    if (processHost) {
      processHost.innerHTML = DATA.processSteps
        .map(st => `
          <div class="process-step-card reveal">
            <div class="process-num">${st.num}</div>
            <h3>${st.title}</h3>
            <p>${st.description}</p>
          </div>
        `)
        .join('');
    }

    // Testimonials, Guides, FAQs
    const testHost = document.getElementById('home-testimonials-grid');
    if (testHost) {
      testHost.innerHTML = DATA.testimonials
        .map(t => `
          <article class="testimonial-card reveal">
            <div class="testimonial-quote-mark">“</div>
            <p>${t.quote}</p>
            <div class="testimonial-author">${t.author}</div>
            <div class="testimonial-meta">${t.role}</div>
          </article>
        `)
        .join('');
    }

    const guidesHost = document.getElementById('home-guides-grid');
    if (guidesHost) {
      guidesHost.innerHTML = DATA.ownerGuides
        .map(g => `
          <article class="guide-card reveal">
            <div class="guide-thumb">
              <img src="${g.image}" alt="${g.title}" loading="lazy" />
              <span class="guide-tag">${g.tag}</span>
            </div>
            <div class="guide-body">
              <div class="guide-meta">${g.meta}</div>
              <h3>${g.title}</h3>
              <p>${g.summary}</p>
              <a href="${g.ctaHref}" class="service-link">${g.ctaText} ${ICONS.arrowRight}</a>
            </div>
          </article>
        `)
        .join('');
    }

    const faqHost = document.getElementById('home-faq-list');
    if (faqHost) {
      faqHost.innerHTML = DATA.faqs
        .map((f, i) => `
          <details class="faq-item reveal" ${i === 0 ? 'open' : ''}>
            <summary>${f.q}</summary>
            <p>${f.a}</p>
          </details>
        `)
        .join('');
    }
  }

  function initPropertiesPage() {
    const gridHost = document.getElementById('archive-properties-grid');
    if (!gridHost) return;
    const params = new URLSearchParams(window.location.search);

    let state = {
      status: params.get('status') || 'All',
      category: params.get('category') || 'All',
      q: params.get('q') || '',
      maxPrice: params.get('maxPrice') || 'All',
      sort: 'featured',
      favoritesOnly: params.get('favorites') === '1',
      view: 'grid'
    };

    const qInput = document.getElementById('filter-q');
    const catSelect = document.getElementById('filter-category');
    const budgetSelect = document.getElementById('filter-budget');
    const sortSelect = document.getElementById('filter-sort');
    const countLabel = document.getElementById('archive-count');
    if (qInput) qInput.value = state.q;
    if (catSelect) catSelect.value = state.category;
    if (budgetSelect) budgetSelect.value = state.maxPrice;

    document.querySelectorAll('#archive-status-tabs .search-status-tab').forEach(tab => {
      const s = tab.getAttribute('data-status');
      tab.classList.toggle('active', s === state.status);
      tab.addEventListener('click', () => {
        document.querySelectorAll('#archive-status-tabs .search-status-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        state.status = s;
        state.favoritesOnly = false;
        render();
      });
    });

    document.getElementById('view-grid-btn')?.addEventListener('click', () => { state.view = 'grid'; render(); });
    document.getElementById('view-list-btn')?.addEventListener('click', () => { state.view = 'list'; render(); });

    function render() {
      const favs = getStoredIds(STORAGE_FAVS);
      let items = DATA.properties.filter(p => {
        if (state.favoritesOnly && !favs.includes(p.id)) return false;
        if (state.status !== 'All' && p.status !== state.status) return false;
        if (state.category !== 'All' && p.type !== state.category) return false;
        if (state.maxPrice !== 'All' && p.priceNumeric > Number(state.maxPrice)) return false;
        if (state.q) {
          const hay = `${p.title} ${p.location} ${p.locality} ${p.typeLabel}`.toLowerCase();
          if (!hay.includes(state.q.toLowerCase())) return false;
        }
        return true;
      });
      if (state.sort === 'price-asc') items.sort((a, b) => a.priceNumeric - b.priceNumeric);
      if (state.sort === 'price-desc') items.sort((a, b) => b.priceNumeric - a.priceNumeric);

      gridHost.className = state.view === 'list' ? 'properties-list' : 'properties-grid';
      if (countLabel) {
        countLabel.textContent = state.favoritesOnly
          ? `Showing ${items.length} saved favorite properties`
          : `Showing ${items.length} of ${DATA.properties.length} properties`;
      }
      gridHost.innerHTML = items.length
        ? items.map(p => buildPropertyCard(p, state.view === 'list')).join('')
        : `<div class="detail-box" style="grid-column:1/-1;text-align:center"><h3>No Matching Properties Found</h3><p>Try resetting filters or call ${DATA.company.phone} for off-market Bengaluru listings.</p><button type="button" class="btn btn-primary btn-sm" id="reset-filters-btn">Reset All Filters</button></div>`;

      document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
        state = { status: 'All', category: 'All', q: '', maxPrice: 'All', sort: 'featured', favoritesOnly: false, view: state.view };
        if (qInput) qInput.value = '';
        if (catSelect) catSelect.value = 'All';
        if (budgetSelect) budgetSelect.value = 'All';
        document.querySelectorAll('#archive-status-tabs .search-status-tab').forEach(t => t.classList.toggle('active', t.getAttribute('data-status') === 'All'));
        render();
      });
      initRevealObserver();
      refreshActionStates();
    }

    document.getElementById('archive-filter-form')?.addEventListener('submit', e => {
      e.preventDefault();
      state.q = qInput?.value.trim() || '';
      state.category = catSelect?.value || 'All';
      state.maxPrice = budgetSelect?.value || 'All';
      state.favoritesOnly = false;
      render();
    });
    sortSelect?.addEventListener('change', () => { state.sort = sortSelect.value; render(); });
    bindCardActionClicks(gridHost);
    render();
  }

  function initPropertyDetailsPage() {
    const host = document.getElementById('property-detail-root');
    if (!host) return;
    const id = new URLSearchParams(window.location.search).get('id');
    const prop = DATA.properties.find(p => p.id === id) || DATA.properties[0];

    const thumbs = prop.gallery
      .map((img, i) => `<button type="button" class="detail-thumb-btn ${i === 0 ? 'active' : ''}" data-src="${img}"><img src="${img}" alt="${prop.title} view ${i + 1}" /></button>`)
      .join('');

    host.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:26px">
        <div>
          <span class="beyot-heading-kicker">${prop.status} • ${prop.typeLabel}</span>
          <h1 style="margin-bottom:6px">${prop.title}</h1>
          <div class="property-location" style="margin-bottom:0">${ICONS.pin}<span>${prop.location}</span></div>
        </div>
        <div style="text-align:right">
          <div style="font-family:var(--font-heading);font-size:28px;font-weight:700;color:var(--beyot-accent)">${prop.price}</div>
          <div style="font-size:13px;color:var(--beyot-muted)">${prop.priceUnit}</div>
        </div>
      </div>
      <div class="detail-layout">
        <div>
          <div class="detail-box" style="padding:18px">
            <img src="${prop.gallery[0]}" alt="${prop.title}" id="detail-main-img" class="detail-gallery-main" />
            <div class="detail-thumbs">${thumbs}</div>
          </div>
          <div class="detail-box">
            <h3>Property Description</h3>
            <p style="margin-bottom:0">${prop.description}</p>
          </div>
          <div class="detail-box">
            <h3>Property Specifications</h3>
            <div class="specs-table">
              <div class="specs-row"><span>Property ID</span><strong>${prop.id.toUpperCase()}</strong></div>
              <div class="specs-row"><span>Category</span><strong>${prop.typeLabel}</strong></div>
              <div class="specs-row"><span>Built-up / Area</span><strong>${prop.sqft.toLocaleString()} Sq Ft</strong></div>
              <div class="specs-row"><span>Plot / Dimensions</span><strong>${prop.plotSize}</strong></div>
              <div class="specs-row"><span>Facing</span><strong>${prop.facing}</strong></div>
              <div class="specs-row"><span>Year Built / Status</span><strong>${prop.yearBuilt}</strong></div>
              <div class="specs-row"><span>Bedrooms / Cabins</span><strong>${prop.beds || 'Open Plot'}</strong></div>
              <div class="specs-row"><span>Parking</span><strong>${prop.parking} Vehicles</strong></div>
            </div>
          </div>
          <div class="detail-box">
            <h3>Key Features &amp; Amenities</h3>
            <div class="amenities-list">${prop.amenities.map(a => `<div class="amenity-item">${ICONS.check}<span>${a}</span></div>`).join('')}</div>
          </div>
        </div>
        <aside>
          <div class="detail-box" style="border-top:4px solid var(--beyot-accent)">
            <h3>Schedule a Site Visit</h3>
            <p style="font-size:13.5px;color:var(--beyot-muted)">Consultant: <strong>${prop.agent}</strong> • ${DATA.company.phone}</p>
            <form id="property-inquiry-form" class="emi-form">
              <div class="form-field"><label>Your Name</label><input class="form-control" required placeholder="Full Name" /></div>
              <div class="form-field"><label>Phone Number</label><input class="form-control" required placeholder="+91 98XXX XXXXX" /></div>
              <div class="form-field"><label>Email Address</label><input class="form-control" type="email" placeholder="you@example.com" /></div>
              <div class="form-field"><label>Message</label><textarea class="form-control" rows="3">I am interested in ${prop.title} (${prop.price}). Please share full documents and visit timings.</textarea></div>
              <button type="submit" class="btn btn-primary">Request Callback</button>
              <a href="https://wa.me/${DATA.company.whatsapp}?text=${encodeURIComponent('Hello, I am interested in ' + prop.title + ' (' + prop.price + ').')}" target="_blank" rel="noopener" class="btn btn-dark">WhatsApp Consultant</a>
              <div class="form-alert" id="property-inquiry-alert">Thank you! Your site visit request for ${prop.title} has been received. Our consultant will call you on ${DATA.company.phone}.</div>
            </form>
          </div>
          <div class="emi-card">
            <h3>EMI Estimator</h3>
            <p class="emi-card-sub">Estimate monthly loan installment for this property.</p>
            <form id="emi-form" class="emi-form">
              <div class="form-field"><label>Property Price (₹)</label><input id="emi-price" type="number" class="form-control" value="${prop.priceNumeric}" /></div>
              <div class="form-field"><label>Down Payment (%)</label><input id="emi-down" type="number" class="form-control" value="20" min="5" max="90" /></div>
              <div class="form-grid-2">
                <div class="form-field"><label>Tenure (Yrs)</label><input id="emi-years" type="number" class="form-control" value="20" min="1" max="30" /></div>
                <div class="form-field"><label>Interest (%)</label><input id="emi-rate" type="number" step="0.1" class="form-control" value="8.5" /></div>
              </div>
              <button type="submit" class="btn btn-dark">Calculate EMI</button>
            </form>
            <div class="emi-result-box">
              <div class="emi-result-label">Estimated Monthly EMI</div>
              <div class="emi-result-value" id="emi-monthly-output">₹ 0 / mo</div>
              <div style="font-size:12px;color:var(--beyot-muted)" id="emi-loan-output"></div>
            </div>
          </div>
        </aside>
      </div>
    `;

    host.querySelectorAll('.detail-thumb-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        host.querySelectorAll('.detail-thumb-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('detail-main-img').src = btn.getAttribute('data-src');
      });
    });

    document.getElementById('property-inquiry-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const form = e.target;
      const inputs = form.querySelectorAll('input, textarea');
      saveLead('nb_inquiries', {
        id: 'INQ-' + Date.now(),
        type: 'Property Visit',
        propertyTitle: prop.title,
        name: inputs[0]?.value || '',
        phone: inputs[1]?.value || '',
        email: inputs[2]?.value || '',
        message: inputs[3]?.value || '',
        status: 'New',
        createdAt: new Date().toISOString()
      });
      document.getElementById('property-inquiry-alert')?.classList.add('show');
      form.reset();
    });

    initEmiCalculator();
  }

  function initGalleryPage() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    function render(cat) {
      const items = cat === 'All' ? DATA.gallery : DATA.gallery.filter(g => g.category === cat);
      grid.innerHTML = items
        .map(g => `
          <div class="gallery-item" data-img="${g.image}" data-title="${g.title}">
            <img src="${g.image}" alt="${g.title}" loading="lazy" />
            <div class="gallery-caption"><span>${g.category}</span><h4>${g.title}</h4></div>
          </div>
        `)
        .join('');
    }
    document.querySelectorAll('#gallery-filters .filter-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#gallery-filters .filter-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.getAttribute('data-cat'));
      });
    });
    const lightbox = document.getElementById('lightbox-modal');
    const lbImg = document.getElementById('lightbox-img');
    const lbCaption = document.getElementById('lightbox-caption');
    grid.addEventListener('click', e => {
      const item = e.target.closest('.gallery-item');
      if (!item || !lightbox) return;
      lbImg.src = item.getAttribute('data-img');
      lbCaption.textContent = item.getAttribute('data-title');
      lightbox.classList.add('open');
    });
    document.getElementById('lightbox-close')?.addEventListener('click', () => lightbox?.classList.remove('open'));
    lightbox?.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('open'); });
    render('All');
  }

  function saveLead(storageKey, record) {
    try {
      const existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
      existing.unshift(record);
      localStorage.setItem(storageKey, JSON.stringify(existing));
    } catch (_) { /* Ignore quota issues */ }
  }

  function initForms() {
    const contactSocials = document.getElementById('contact-socials-host');
    if (contactSocials) contactSocials.innerHTML = buildSocialHtml('social-icon-btn');

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      const intentParam = new URLSearchParams(window.location.search).get('intent');
      const intentSel = document.getElementById('contact-looking-for');
      if (intentParam && intentSel) {
        const match = [...intentSel.options].find(o => o.value.toLowerCase().includes(intentParam.toLowerCase()));
        if (match) intentSel.value = match.value;
      }
      contactForm.addEventListener('submit', e => {
        e.preventDefault();
        saveLead('nb_inquiries', {
          id: 'INQ-' + Date.now(),
          type: document.getElementById('contact-looking-for')?.value || 'General Inquiry',
          name: `${document.getElementById('c-fname')?.value || ''} ${document.getElementById('c-lname')?.value || ''}`.trim(),
          email: document.getElementById('c-email')?.value || '',
          phone: document.getElementById('c-phone')?.value || '',
          preferredMethod: document.getElementById('c-method')?.value || 'Phone',
          message: document.getElementById('c-msg')?.value || '',
          status: 'New',
          createdAt: new Date().toISOString()
        });
        document.getElementById('contact-alert')?.classList.add('show');
        contactForm.reset();
      });
    }
    const submitPropForm = document.getElementById('submit-property-form');
    if (submitPropForm) {
      submitPropForm.addEventListener('submit', e => {
        e.preventDefault();
        saveLead('nb_submissions', {
          id: 'SUB-' + Date.now(),
          ownerName: document.getElementById('sp-owner')?.value || '',
          phone: document.getElementById('sp-phone')?.value || '',
          email: document.getElementById('sp-email')?.value || '',
          purpose: document.getElementById('sp-purpose')?.value || 'For Sale',
          propertyType: document.getElementById('sp-type')?.value || 'Residential',
          expectedPrice: document.getElementById('sp-price')?.value || '₹ On Request',
          locality: document.getElementById('sp-locality')?.value || 'Bengaluru',
          area: document.getElementById('sp-area')?.value || '1200',
          notes: document.getElementById('sp-notes')?.value || '',
          status: 'Pending Review',
          createdAt: new Date().toISOString()
        });
        document.getElementById('submit-property-alert')?.classList.add('show');
        submitPropForm.reset();
      });
    }
  }

  function initRevealObserver() {
    const els = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.1 });
      els.forEach(el => io.observe(el));
    } else {
      els.forEach(el => el.classList.add('in'));
    }
  }

  function initBlogsPage() {
    const grid = document.getElementById('blogs-grid');
    if (!grid) return;

    const readerModal = document.getElementById('blog-modal');
    const readerTitle = document.getElementById('blog-modal-title');
    const readerMeta = document.getElementById('blog-modal-meta');
    const readerImg = document.getElementById('blog-modal-img');
    const readerBody = document.getElementById('blog-modal-body');

    function openPost(postId) {
      const post = DATA.ownerGuides.find(g => g.id === postId) || DATA.ownerGuides[0];
      if (!post || !readerModal) return;
      readerTitle.textContent = post.title;
      readerMeta.textContent = `${post.tag} • ${post.date || 'Recent'} • ${post.meta}`;
      readerImg.src = post.image;
      readerImg.alt = post.title;
      const paras = Array.isArray(post.content) && post.content.length ? post.content : [post.summary];
      readerBody.innerHTML = paras.map(p => `<p>${p}</p>`).join('');
      readerModal.classList.add('open');
    }

    function render(cat) {
      const list = cat === 'All' ? DATA.ownerGuides : DATA.ownerGuides.filter(g => g.category === cat);
      grid.innerHTML = list
        .map(g => `
          <article class="guide-card">
            <div class="guide-thumb">
              <img src="${g.image}" alt="${g.title}" loading="lazy" />
              <span class="guide-tag">${g.tag}</span>
            </div>
            <div class="guide-body">
              <div class="guide-meta">${g.date || ''} • ${g.meta}</div>
              <h3>${g.title}</h3>
              <p>${g.summary}</p>
              <button type="button" class="service-link" style="background:none;border-left:0;border-right:0;border-bottom:0;cursor:pointer;text-align:left" data-open-blog="${g.id || ''}">Read Full Article ${ICONS.arrowRight}</button>
            </div>
          </article>
        `)
        .join('');
    }

    document.querySelectorAll('#blog-filters .filter-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#blog-filters .filter-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.getAttribute('data-cat'));
      });
    });

    grid.addEventListener('click', e => {
      const btn = e.target.closest('[data-open-blog]');
      if (btn) openPost(btn.getAttribute('data-open-blog'));
    });

    document.getElementById('blog-modal-close')?.addEventListener('click', () => readerModal?.classList.remove('open'));
    readerModal?.addEventListener('click', e => { if (e.target === readerModal) readerModal.classList.remove('open'); });

    render('All');
    const postParam = new URLSearchParams(window.location.search).get('post');
    if (postParam) openPost(postParam);
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderGlobalChrome();
    initHomePage();
    renderServices('services-page-grid');
    initPropertiesPage();
    initPropertyDetailsPage();
    initGalleryPage();
    initBlogsPage();
    initForms();
    document.addEventListener('click', e => {
      if (e.target && typeof e.target.closest === 'function' && e.target.closest('[data-social-placeholder]')) {
        e.preventDefault();
      }
    });
    initRevealObserver();
  });
})();
