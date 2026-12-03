/**
 * Namma Bhoomi Properties — Full-Site CMS Admin Controller (/admin)
 */
(function () {
  const CMS_KEY = 'nb_cms_data';
  const AUTH_KEY = 'nb_admin_auth';
  const EMAIL_KEY = 'nb_admin_email';
  const PASS_KEY = 'nb_admin_pass';
  const INQ_KEY = 'nb_inquiries';
  const SUB_KEY = 'nb_submissions';

  const DEFAULT_EMAIL = 'admin@nammabhoomiproperties.com';
  const DEFAULT_PASS = 'NammaAdmin@2026';

  function getAdminEmail() {
    try { return (localStorage.getItem(EMAIL_KEY) || DEFAULT_EMAIL).trim().toLowerCase(); }
    catch (_) { return DEFAULT_EMAIL; }
  }

  function getAdminPass() {
    try { return localStorage.getItem(PASS_KEY) || DEFAULT_PASS; }
    catch (_) { return DEFAULT_PASS; }
  }

  const AVAILABLE_IMAGES = [
    'assets/images/hero-villa-1.jpg',
    'assets/images/hero-villa-2.jpg',
    'assets/images/hero-commercial-3.jpg',
    'assets/images/bengaluru-construction.jpg',
    'assets/images/bengaluru-apartment.jpg',
    'assets/images/bengaluru-plot.jpg',
    'assets/images/property-luxury-pool.jpg',
    'assets/images/property-commercial-towers.jpg',
    'assets/images/property-glass-office.jpg',
    'assets/images/property-urban-residency.jpg',
    'assets/images/property-heritage-commercial.jpg',
    'assets/images/property-independent-1.jpg',
    'assets/images/property-independent-2.jpg',
    'assets/images/property-independent-3.jpg',
    'assets/images/commercial-tower-tall.jpg',
    'assets/images/about-site-team.jpg',
    'assets/images/appraisal-banner.jpg'
  ];

  let cmsData = JSON.parse(JSON.stringify(window.NAMMA_BHOOMI_DATA));
  let activeTab = 'overview';

  function toast(msg) {
    const el = document.getElementById('admin-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 2800);
  }

  function persistCms(msg) {
    try {
      localStorage.setItem(CMS_KEY, JSON.stringify(cmsData));
      window.NAMMA_BHOOMI_DATA = JSON.parse(JSON.stringify(cmsData));
    } catch (_) {
      toast('Browser storage limit reached — please reduce image data or reset defaults.');
      return;
    }
    updateBadges();
    renderActiveTab();
    if (msg) toast(msg);
  }

  function getList(key) {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); }
    catch (_) { return []; }
  }

  function setList(key, arr) {
    try { localStorage.setItem(key, JSON.stringify(arr)); }
    catch (_) {}
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function updateBadges() {
    const s = (cmsData.company && cmsData.company.socials) || {};
    const activeSocials = ['facebook', 'instagram', 'twitter', 'youtube'].filter(k => String(s[k] ?? '').trim() !== '').length;
    const map = {
      'cnt-socials': activeSocials,
      'cnt-hero': cmsData.heroSlides.length,
      'cnt-services': cmsData.services.length,
      'cnt-properties': cmsData.properties.length,
      'cnt-gallery': cmsData.gallery.length,
      'cnt-guides': cmsData.ownerGuides.length,
      'cnt-testimonials': cmsData.testimonials.length,
      'cnt-faqs': cmsData.faqs.length,
      'cnt-inquiries': getList(INQ_KEY).length + getList(SUB_KEY).length
    };
    Object.entries(map).forEach(([id, count]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(count);
    });
  }

  function openModal(title, fields, initial, onSave) {
    const modal = document.getElementById('admin-modal');
    const titleEl = document.getElementById('admin-modal-title');
    const form = document.getElementById('admin-modal-form');
    if (!modal || !form || !titleEl) return;

    titleEl.textContent = title;
    form.innerHTML = fields
      .map(f => {
        const val = initial ? initial[f.name] : (f.default ?? '');
        if (f.type === 'textarea') {
          const textVal = Array.isArray(val) ? val.join('\n') : (val ?? '');
          return `<div class="form-field"><label>${f.label}</label><textarea name="${f.name}" class="form-control" ${f.required ? 'required' : ''}>${escapeHtml(textVal)}</textarea></div>`;
        }
        if (f.type === 'select') {
          const opts = f.options.map(o => {
            const v = typeof o === 'string' ? o : o.value;
            const l = typeof o === 'string' ? o : o.label;
            return `<option value="${escapeHtml(v)}" ${String(val) === String(v) ? 'selected' : ''}>${escapeHtml(l)}</option>`;
          }).join('');
          return `<div class="form-field"><label>${f.label}</label><select name="${f.name}" class="form-control">${opts}</select></div>`;
        }
        if (f.type === 'checkbox') {
          return `<label style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600"><input type="checkbox" name="${f.name}" ${val ? 'checked' : ''} /> ${f.label}</label>`;
        }
        if (f.type === 'image') {
          const opts = AVAILABLE_IMAGES.map(img => `<option value="${img}" ${val === img ? 'selected' : ''}>${img.replace('assets/images/', '')}</option>`).join('');
          return `
            <div class="form-grid-2">
              <div class="form-field"><label>${f.label} (Local Preset)</label><select data-img-select="${f.name}" class="form-control">${opts}<option value="">Custom Path / URL</option></select></div>
              <div class="form-field"><label>Image Path or URL</label><input type="text" name="${f.name}" class="form-control" value="${escapeHtml(val)}" required /></div>
            </div>
          `;
        }
        return `<div class="form-field"><label>${f.label}</label><input type="${f.type || 'text'}" name="${f.name}" class="form-control" value="${escapeHtml(val)}" ${f.required ? 'required' : ''} /></div>`;
      })
      .join('') + `<button type="submit" class="btn btn-primary">Save Changes</button>`;

    form.querySelectorAll('[data-img-select]').forEach(sel => {
      sel.addEventListener('change', () => {
        const targetName = sel.getAttribute('data-img-select');
        const inp = form.querySelector(`[name="${targetName}"]`);
        if (inp && sel.value) inp.value = sel.value;
      });
    });

    form.onsubmit = e => {
      e.preventDefault();
      const out = Object.assign({}, initial || {});
      fields.forEach(f => {
        const el = form.elements[f.name];
        if (!el) return;
        if (f.type === 'checkbox') out[f.name] = el.checked;
        else if (f.type === 'number') out[f.name] = Number(el.value) || 0;
        else if (f.isList) out[f.name] = el.value.split('\n').map(s => s.trim()).filter(Boolean);
        else if (f.type === 'password') out[f.name] = el.value;
        else out[f.name] = el.value.trim();
      });
      if (onSave(out) !== false) modal.classList.remove('open');
    };
    modal.classList.add('open');
  }

  const COLLECTION_CONFIG = {
    hero: {
      title: 'Hero Slider Slides',
      key: 'heroSlides',
      columns: [
        { label: 'Image', render: r => `<img src="${escapeHtml(r.image)}" class="admin-thumb" alt="" />` },
        { label: 'Slide Title', render: r => `<strong>${escapeHtml(r.title)}</strong><br><small style="color:var(--beyot-muted)">${escapeHtml(r.status)}</small>` },
        { label: 'Price / Tag', render: r => escapeHtml(r.price) },
        { label: 'CTA', render: r => escapeHtml(r.ctaText) }
      ],
      fields: [
        { name: 'status', label: 'Badge / Status Pill', required: true },
        { name: 'locality', label: 'Locality Line', required: true },
        { name: 'title', label: 'Main Headline (H1)', required: true },
        { name: 'description', label: 'Subtitle / Summary', type: 'textarea', required: true },
        { name: 'price', label: 'Highlight Price / Label', required: true },
        { name: 'priceNote', label: 'Price Note', required: true },
        { name: 'area', label: 'Spec 1 (Area / Scale)' },
        { name: 'beds', label: 'Spec 2' },
        { name: 'baths', label: 'Spec 3' },
        { name: 'parking', label: 'Spec 4' },
        { name: 'ctaText', label: 'Primary Button Label', required: true },
        { name: 'ctaHref', label: 'Primary Button Link', required: true },
        { name: 'secondaryText', label: 'Secondary Button Label', default: 'Our Services' },
        { name: 'secondaryHref', label: 'Secondary Button Link', default: 'services.html' },
        { name: 'image', label: 'Background Photo', type: 'image', default: 'assets/images/hero-villa-1.jpg' }
      ]
    },
    services: {
      title: 'Services Catalog',
      key: 'services',
      columns: [
        { label: 'Service Title', render: r => `<strong>${escapeHtml(r.title)}</strong><br><small style="color:var(--beyot-muted)">${escapeHtml(r.badge)}</small>` },
        { label: 'Featured', render: r => r.featured ? '<span class="status-pill featured">Featured</span>' : '<span class="status-pill">Standard</span>' },
        { label: 'Summary', render: r => escapeHtml(r.summary).slice(0, 90) + '...' },
        { label: 'CTA Link', render: r => `<code>${escapeHtml(r.ctaHref)}</code>` }
      ],
      fields: [
        { name: 'id', label: 'Anchor Slug ID (e.g. construction)', required: true },
        { name: 'title', label: 'Service Title', required: true },
        { name: 'badge', label: 'Badge Label', default: 'Core Service' },
        { name: 'icon', label: 'Icon Type', type: 'select', options: ['home', 'building', 'clipboard', 'construction', 'management', 'chart', 'key', 'shield'] },
        { name: 'featured', label: 'Highlight as Featured Service', type: 'checkbox', default: true },
        { name: 'summary', label: 'Summary Description', type: 'textarea', required: true },
        { name: 'points', label: 'Bullet Points (one per line)', type: 'textarea', isList: true },
        { name: 'ctaText', label: 'CTA Button Text', required: true },
        { name: 'ctaHref', label: 'CTA Link URL', required: true }
      ]
    },
    properties: {
      title: 'Properties & Listings',
      key: 'properties',
      columns: [
        { label: 'Photo', render: r => `<img src="${escapeHtml(r.image)}" class="admin-thumb" alt="" />` },
        { label: 'Title & Locality', render: r => `<strong>${escapeHtml(r.title)}</strong><br><small style="color:var(--beyot-muted)">${escapeHtml(r.locality)}</small>` },
        { label: 'Category / Status', render: r => `${escapeHtml(r.type)} • <span class="status-pill featured">${escapeHtml(r.status)}</span>` },
        { label: 'Price & Area', render: r => `<strong>${escapeHtml(r.price)}</strong><br><small>${r.sqft} Sq Ft</small>` }
      ],
      fields: [
        { name: 'id', label: 'Unique Slug ID (e.g. nb-laggere-plot)', required: true },
        { name: 'title', label: 'Property Title', required: true },
        { name: 'type', label: 'Category', type: 'select', options: ['Residential', 'Apartment', 'Commercial', 'Plot'] },
        { name: 'typeLabel', label: 'Display Type Label', default: 'Residential Home', required: true },
        { name: 'status', label: 'Listing Status', type: 'select', options: ['For Sale', 'For Rent', 'Commercial'] },
        { name: 'badge', label: 'Ribbon Badge', default: 'Featured' },
        { name: 'price', label: 'Formatted Price (e.g. ₹ 95,00,000)', required: true },
        { name: 'priceNumeric', label: 'Numeric Price (for Search/EMI)', type: 'number', default: 9500000 },
        { name: 'priceUnit', label: 'Price Note (e.g. Negotiable / / month)', default: 'Negotiable' },
        { name: 'location', label: 'Full Location Address', required: true },
        { name: 'locality', label: 'Locality Short Name', required: true },
        { name: 'sqft', label: 'Area (Sq Ft)', type: 'number', default: 1200 },
        { name: 'beds', label: 'Bedrooms / Cabins', type: 'number', default: 3 },
        { name: 'baths', label: 'Bathrooms', type: 'number', default: 3 },
        { name: 'parking', label: 'Parking Slots', type: 'number', default: 1 },
        { name: 'agent', label: 'Assigned Consultant', default: 'Mohan Kumar RA' },
        { name: 'posted', label: 'Posted Label', default: 'New Listing' },
        { name: 'facing', label: 'Facing', default: 'East Facing' },
        { name: 'plotSize', label: 'Dimensions / Plot Size', default: '30 × 40 Ft' },
        { name: 'yearBuilt', label: 'Year Built / Status', default: '2025' },
        { name: 'image', label: 'Main Photo', type: 'image', default: 'assets/images/hero-villa-1.jpg' },
        { name: 'description', label: 'Property Description', type: 'textarea', required: true },
        { name: 'amenities', label: 'Amenities (one per line)', type: 'textarea', isList: true }
      ],
      onPrepare: item => {
        if (!item.gallery || !item.gallery.length) item.gallery = [item.image];
        else item.gallery[0] = item.image;
        return item;
      }
    },
    gallery: {
      title: 'Portfolio Gallery',
      key: 'gallery',
      columns: [
        { label: 'Image', render: r => `<img src="${escapeHtml(r.image)}" class="admin-thumb" alt="" />` },
        { label: 'Title', render: r => `<strong>${escapeHtml(r.title)}</strong>` },
        { label: 'Category', render: r => `<span class="status-pill">${escapeHtml(r.category)}</span>` }
      ],
      fields: [
        { name: 'title', label: 'Project Caption', required: true },
        { name: 'category', label: 'Category', type: 'select', options: ['Construction', 'Residential', 'Commercial', 'Plots'] },
        { name: 'image', label: 'Photo', type: 'image', default: 'assets/images/hero-villa-1.jpg' }
      ]
    },
    guides: {
      title: 'Blogs & Guides',
      key: 'ownerGuides',
      columns: [
        { label: 'Cover', render: r => `<img src="${escapeHtml(r.image)}" class="admin-thumb" alt="" />` },
        { label: 'Title & Tag', render: r => `<strong>${escapeHtml(r.title)}</strong><br><small>${escapeHtml(r.tag)} • ${escapeHtml(r.category || '')}</small>` },
        { label: 'Date / Meta', render: r => `${escapeHtml(r.date || '')}<br><small>${escapeHtml(r.meta)}</small>` }
      ],
      fields: [
        { name: 'id', label: 'Article Slug ID', required: true },
        { name: 'tag', label: 'Badge Tag', required: true },
        { name: 'category', label: 'Blog Category', type: 'select', options: ['Construction', 'Property Management', 'Buyer Guide'] },
        { name: 'date', label: 'Published Date', default: '03 Dec 2026' },
        { name: 'meta', label: 'Meta / Read Time', required: true },
        { name: 'title', label: 'Blog Headline', required: true },
        { name: 'summary', label: 'Short Summary', type: 'textarea', required: true },
        { name: 'content', label: 'Full Article Paragraphs (one per line)', type: 'textarea', isList: true },
        { name: 'ctaText', label: 'Button Label', default: 'Read Article' },
        { name: 'ctaHref', label: 'Target Link', default: 'blogs.html' },
        { name: 'image', label: 'Cover Image', type: 'image', default: 'assets/images/bengaluru-construction.jpg' }
      ]
    },
    testimonials: {
      title: 'Client Testimonials',
      key: 'testimonials',
      columns: [
        { label: 'Author', render: r => `<strong>${escapeHtml(r.author)}</strong><br><small>${escapeHtml(r.role)}</small>` },
        { label: 'Quote', render: r => escapeHtml(r.quote) }
      ],
      fields: [
        { name: 'author', label: 'Client / Source Name', required: true },
        { name: 'role', label: 'Location / Designation', required: true },
        { name: 'quote', label: 'Testimonial Quote', type: 'textarea', required: true }
      ]
    },
    faqs: {
      title: 'Frequently Asked Questions',
      key: 'faqs',
      columns: [
        { label: 'Question', render: r => `<strong>${escapeHtml(r.q)}</strong>` },
        { label: 'Answer', render: r => escapeHtml(r.a).slice(0, 120) + '...' }
      ],
      fields: [
        { name: 'q', label: 'Question', required: true },
        { name: 'a', label: 'Answer', type: 'textarea', required: true }
      ]
    }
  };

  function renderOverview(host) {
    const inqs = getList(INQ_KEY);
    const subs = getList(SUB_KEY);
    host.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card accent"><div class="kpi-label">Active Services</div><div class="kpi-val">${cmsData.services.length}</div></div>
        <div class="kpi-card accent"><div class="kpi-label">Property Listings</div><div class="kpi-val">${cmsData.properties.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">Client Inquiries</div><div class="kpi-val">${inqs.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">Owner Submissions</div><div class="kpi-val">${subs.length}</div></div>
      </div>

      <div class="admin-card">
        <div class="admin-card-head">
          <div>
            <h2>Quick Website Management</h2>
            <span style="font-size:12.5px;color:var(--beyot-muted)">Current Login ID: <strong>${escapeHtml(getAdminEmail())}</strong></span>
          </div>
          <button type="button" class="btn btn-dark btn-xs" id="change-pass-btn">Change Login ID &amp; Password</button>
        </div>
        <p style="color:var(--beyot-muted);font-size:14.5px">
          From this panel you control <strong>100% of Namma Bhoomi Properties</strong>: Company address, phone &amp; Social Media links, Hero slides, Services (Homes for Sale, Commercial, Construction, Property Management, etc.), Property Listings, Gallery photos, Blogs &amp; Guides, Testimonials, FAQs, and Customer Leads.
        </p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px">
          <button type="button" class="btn btn-primary btn-sm" data-jump="services">+ Manage Services</button>
          <button type="button" class="btn btn-dark btn-sm" data-jump="properties">+ Add / Edit Property</button>
          <button type="button" class="btn btn-outline btn-sm" data-jump="socials">Manage Social Media Links</button>
          <button type="button" class="btn btn-outline btn-sm" data-jump="company">Edit Company Contact</button>
          <button type="button" class="btn btn-outline btn-sm" data-jump="inquiries">View Inquiries (${inqs.length + subs.length})</button>
        </div>
      </div>
    `;

    host.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => switchTab(b.getAttribute('data-jump'))));
    document.getElementById('change-pass-btn')?.addEventListener('click', () => {
      openModal('Change Admin Login ID & Password', [
        { name: 'newEmail', label: 'Admin Login Email / ID (min 3 characters)', required: true },
        { name: 'newPass', label: 'New Password (min 6 chars — leave blank to keep current)', type: 'password' },
        { name: 'confirmPass', label: 'Confirm New Password', type: 'password' }
      ], { newEmail: getAdminEmail(), newPass: '', confirmPass: '' }, vals => {
        const cleanId = String(vals.newEmail || '').trim().toLowerCase();
        if (cleanId.length < 3) {
          toast('Login Email / ID must be at least 3 characters.');
          return false;
        }
        const newPass = String(vals.newPass || '');
        const confirmPass = String(vals.confirmPass || '');
        if (newPass) {
          if (newPass.length < 6) {
            toast('New password must be at least 6 characters.');
            return false;
          }
          if (newPass !== confirmPass) {
            toast('New password and confirmation do not match.');
            return false;
          }
          try { localStorage.setItem(PASS_KEY, newPass); } catch (_) {}
        }
        try { localStorage.setItem(EMAIL_KEY, cleanId); } catch (_) {}
        renderActiveTab();
        toast(newPass ? 'Admin Login ID & Password updated!' : 'Admin Login ID updated!');
      });
    });
  }

  function renderCompanyTab(host) {
    const c = cmsData.company;
    host.innerHTML = `
      <div class="admin-card">
        <div class="admin-card-head">
          <h2>Company Information &amp; Contact Details</h2>
          <button type="button" class="btn btn-outline btn-xs" id="jump-socials-btn">Manage Social Media Links →</button>
        </div>
        <form id="admin-company-form" class="emi-form">
          <div class="form-grid-2">
            <div class="form-field"><label>Company Name</label><input name="name" class="form-control" value="${escapeHtml(c.name)}" required /></div>
            <div class="form-field"><label>Primary Contact Person</label><input name="contactPerson" class="form-control" value="${escapeHtml(c.contactPerson)}" required /></div>
          </div>
          <div class="form-field"><label>Tagline</label><input name="tagline" class="form-control" value="${escapeHtml(c.tagline)}" /></div>
          <div class="form-grid-2">
            <div class="form-field"><label>Phone Display</label><input name="phone" class="form-control" value="${escapeHtml(c.phone)}" required /></div>
            <div class="form-field"><label>WhatsApp Digits (with 91)</label><input name="whatsapp" class="form-control" value="${escapeHtml(c.whatsapp)}" required /></div>
          </div>
          <div class="form-grid-2">
            <div class="form-field"><label>Email Address</label><input name="email" type="email" class="form-control" value="${escapeHtml(c.email)}" required /></div>
            <div class="form-field"><label>Working Hours</label><input name="hours" class="form-control" value="${escapeHtml(c.hours)}" /></div>
          </div>
          <div class="form-field"><label>Full Office Address</label><textarea name="fullAddress" class="form-control">${escapeHtml(c.fullAddress)}</textarea></div>
          <div class="form-field"><label>Footer Copyright Text</label><input name="copyright" class="form-control" value="${escapeHtml(c.copyright)}" /></div>
          <button type="submit" class="btn btn-primary" style="width:fit-content">Save Company Settings</button>
        </form>
      </div>
    `;

    document.getElementById('jump-socials-btn')?.addEventListener('click', () => switchTab('socials'));

    document.getElementById('admin-company-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      cmsData.company.name = fd.get('name');
      cmsData.company.contactPerson = fd.get('contactPerson');
      cmsData.company.tagline = fd.get('tagline');
      cmsData.company.phone = fd.get('phone');
      cmsData.company.phoneHref = 'tel:' + String(fd.get('phone')).replace(/[^+\d]/g, '');
      cmsData.company.whatsapp = fd.get('whatsapp');
      cmsData.company.email = fd.get('email');
      cmsData.company.hours = fd.get('hours');
      cmsData.company.fullAddress = fd.get('fullAddress');
      cmsData.company.copyright = fd.get('copyright');
      persistCms('Company details saved!');
    });
  }

  const SOCIAL_PLATFORMS = [
    {
      key: 'facebook',
      label: 'Facebook',
      placeholder: '# or https://www.facebook.com/nammabhoomi',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>'
    },
    {
      key: 'instagram',
      label: 'Instagram',
      placeholder: '# or https://www.instagram.com/nammabhoomi',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>'
    },
    {
      key: 'twitter',
      label: 'X (Twitter)',
      placeholder: '# or https://x.com/nammabhoomi',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4l16 16M20 4 4 20"/></svg>'
    },
    {
      key: 'youtube',
      label: 'YouTube',
      placeholder: '# or https://www.youtube.com/@nammabhoomi',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>'
    }
  ];

  function socialStatusPill(val) {
    const trimmed = String(val ?? '').trim();
    if (!trimmed) return '<span class="status-pill">Hidden</span>';
    if (trimmed === '#') return '<span class="status-pill featured">Placeholder (#)</span>';
    return '<span class="status-pill ok">Live URL</span>';
  }

  function renderSocialsTab(host) {
    const s = (cmsData.company && cmsData.company.socials) || {};
    const previewHtml = SOCIAL_PLATFORMS
      .filter(p => String(s[p.key] ?? '').trim() !== '')
      .map(p => `<span title="${p.label}: ${escapeHtml(s[p.key])}" style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:8px;background:rgba(255,255,255,0.1);color:#F7A823;border:1px solid rgba(255,255,255,0.16)">${p.icon}</span>`)
      .join('') || '<span style="color:#C5C8DC;font-size:13px">All social icons are currently hidden.</span>';

    host.innerHTML = `
      <div class="admin-card">
        <div class="admin-card-head">
          <div>
            <h2>Social Media Management</h2>
            <span style="font-size:13px;color:var(--beyot-muted)">Appears in Header Top Bar, Footer &amp; Contact Page. Use <code>#</code> for coming soon links, paste your profile URL, or leave blank to hide.</span>
          </div>
          <button type="button" class="btn btn-dark btn-xs" id="social-set-all-hash">Set All to #</button>
        </div>

        <div style="background:var(--beyot-dark);color:#FFFFFF;padding:14px 18px;border-radius:8px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:20px">
          <span style="font-size:13px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#D5D8EB">Live Website Icon Preview</span>
          <div style="display:flex;gap:10px;align-items:center">${previewHtml}</div>
        </div>

        <form id="admin-socials-form" class="emi-form">
          ${SOCIAL_PLATFORMS.map(p => {
            const val = String(s[p.key] ?? '');
            return `
              <div style="border:1px solid var(--beyot-border);padding:16px;border-radius:8px;background:#FAF9F6">
                <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:10px">
                  <div style="display:flex;align-items:center;gap:10px">
                    <span style="width:36px;height:36px;border-radius:8px;background:var(--beyot-dark);color:var(--beyot-amber);display:inline-flex;align-items:center;justify-content:center">${p.icon}</span>
                    <div>
                      <strong style="font-size:14.5px;color:var(--beyot-dark)">${p.label}</strong>
                    </div>
                  </div>
                  ${socialStatusPill(val)}
                </div>
                <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                  <input name="${p.key}" id="social-input-${p.key}" class="form-control" style="flex:1;min-width:220px;background:#FFFFFF" value="${escapeHtml(val)}" placeholder="${p.placeholder}" />
                  <button type="button" class="btn btn-outline btn-xs" data-social-fill="${p.key}" data-val="#">Use #</button>
                  <button type="button" class="btn btn-dark btn-xs" data-social-fill="${p.key}" data-val="">Hide</button>
                </div>
              </div>
            `;
          }).join('')}
          <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:6px">
            <button type="submit" class="btn btn-primary">Save Social Media Links</button>
          </div>
        </form>
      </div>
    `;

    host.querySelectorAll('[data-social-fill]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-social-fill');
        const val = btn.getAttribute('data-val') ?? '';
        const inp = document.getElementById(`social-input-${key}`);
        if (inp) inp.value = val;
      });
    });

    document.getElementById('social-set-all-hash')?.addEventListener('click', () => {
      SOCIAL_PLATFORMS.forEach(p => {
        const inp = document.getElementById(`social-input-${p.key}`);
        if (inp) inp.value = '#';
      });
    });

    document.getElementById('admin-socials-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(e.target);
      cmsData.company.socials = {
        facebook: String(fd.get('facebook') ?? '').trim(),
        instagram: String(fd.get('instagram') ?? '').trim(),
        twitter: String(fd.get('twitter') ?? '').trim(),
        youtube: String(fd.get('youtube') ?? '').trim()
      };
      persistCms('Social media links updated across Header, Footer & Contact page!');
    });
  }

  function renderCollectionTab(host, tabId) {
    const cfg = COLLECTION_CONFIG[tabId];
    const items = cmsData[cfg.key];
    host.innerHTML = `
      <div class="admin-card">
        <div class="admin-card-head">
          <h2>${cfg.title} (${items.length})</h2>
          <button type="button" class="btn btn-primary btn-sm" id="add-item-btn">+ Add New</button>
        </div>
        <div class="admin-table-wrap">
          <table class="admin-table">
            <thead>
              <tr>
                ${cfg.columns.map(c => `<th>${c.label}</th>`).join('')}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${items.map((item, idx) => `
                <tr>
                  ${cfg.columns.map(c => `<td>${c.render(item)}</td>`).join('')}
                  <td>
                    <div class="row-actions">
                      <button type="button" class="btn btn-dark btn-xs" data-edit="${idx}">Edit</button>
                      <button type="button" class="btn btn-danger btn-xs" data-del="${idx}">Delete</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('add-item-btn')?.addEventListener('click', () => {
      openModal(`Add ${cfg.title}`, cfg.fields, null, item => {
        const finalItem = cfg.onPrepare ? cfg.onPrepare(item) : item;
        items.push(finalItem);
        persistCms(`Added new entry to ${cfg.title}.`);
      });
    });

    host.querySelectorAll('[data-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-edit'));
        openModal(`Edit ${cfg.title}`, cfg.fields, items[i], updated => {
          items[i] = cfg.onPrepare ? cfg.onPrepare(updated) : updated;
          persistCms(`Updated ${cfg.title}.`);
        });
      });
    });

    host.querySelectorAll('[data-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-del'));
        items.splice(i, 1);
        persistCms(`Removed item from ${cfg.title}.`);
      });
    });
  }

  function renderInquiriesTab(host) {
    const inqs = getList(INQ_KEY);
    const subs = getList(SUB_KEY);

    host.innerHTML = `
      <div class="admin-card">
        <div class="admin-card-head">
          <h2>Contact &amp; Property Visit Inquiries (${inqs.length})</h2>
        </div>
        ${inqs.length ? `
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Date</th><th>Name &amp; Contact</th><th>Purpose / Property</th><th>Message</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${inqs.map((q, idx) => `
                  <tr>
                    <td>${new Date(q.createdAt).toLocaleDateString()}</td>
                    <td><strong>${escapeHtml(q.name)}</strong><br><small>${escapeHtml(q.phone)} • ${escapeHtml(q.email)}</small></td>
                    <td><span class="status-pill">${escapeHtml(q.type)}</span>${q.propertyTitle ? `<br><small>${escapeHtml(q.propertyTitle)}</small>` : ''}</td>
                    <td>${escapeHtml(q.message)}</td>
                    <td><span class="status-pill ${q.status === 'Resolved' ? 'ok' : 'featured'}">${escapeHtml(q.status)}</span></td>
                    <td class="row-actions">
                      <button type="button" class="btn btn-dark btn-xs" data-inq-toggle="${idx}">Mark Resolved</button>
                      <button type="button" class="btn btn-danger btn-xs" data-inq-del="${idx}">Delete</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : '<p style="color:var(--beyot-muted);margin:0">No inquiries submitted yet from Contact Us or Property Details pages.</p>'}
      </div>

      <div class="admin-card">
        <div class="admin-card-head">
          <h2>Owner Property Submissions (${subs.length})</h2>
        </div>
        ${subs.length ? `
          <div class="admin-table-wrap">
            <table class="admin-table">
              <thead><tr><th>Owner &amp; Phone</th><th>Property Details</th><th>Price &amp; Locality</th><th>Notes</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${subs.map((s, idx) => `
                  <tr>
                    <td><strong>${escapeHtml(s.ownerName)}</strong><br><small>${escapeHtml(s.phone)}</small></td>
                    <td>${escapeHtml(s.propertyType)} • <span class="status-pill">${escapeHtml(s.purpose)}</span><br><small>${escapeHtml(s.area)} Sq Ft</small></td>
                    <td><strong>${escapeHtml(s.expectedPrice)}</strong><br><small>${escapeHtml(s.locality)}</small></td>
                    <td>${escapeHtml(s.notes)}</td>
                    <td><span class="status-pill ${s.status === 'Published' ? 'ok' : 'featured'}">${escapeHtml(s.status)}</span></td>
                    <td class="row-actions">
                      <button type="button" class="btn btn-primary btn-xs" data-sub-publish="${idx}">Publish to Listings</button>
                      <button type="button" class="btn btn-danger btn-xs" data-sub-del="${idx}">Delete</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : '<p style="color:var(--beyot-muted);margin:0">No owner property submissions yet from the List Your Property form.</p>'}
      </div>
    `;

    host.querySelectorAll('[data-inq-toggle]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.getAttribute('data-inq-toggle'));
      inqs[i].status = inqs[i].status === 'Resolved' ? 'New' : 'Resolved';
      setList(INQ_KEY, inqs);
      renderActiveTab();
      toast('Inquiry status updated.');
    }));
    host.querySelectorAll('[data-inq-del]').forEach(b => b.addEventListener('click', () => {
      inqs.splice(Number(b.getAttribute('data-inq-del')), 1);
      setList(INQ_KEY, inqs);
      updateBadges();
      renderActiveTab();
      toast('Inquiry deleted.');
    }));

    host.querySelectorAll('[data-sub-publish]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.getAttribute('data-sub-publish'));
      const sub = subs[i];
      cmsData.properties.unshift({
        id: 'nb-owner-' + Date.now(),
        title: `${sub.locality} ${sub.propertyType}`,
        type: sub.propertyType.includes('Commercial') ? 'Commercial' : sub.propertyType.includes('Plot') ? 'Plot' : sub.propertyType.includes('Apartment') ? 'Apartment' : 'Residential',
        typeLabel: sub.propertyType,
        status: sub.purpose === 'For Rent' ? 'For Rent' : 'For Sale',
        badge: 'New Owner Listing',
        price: sub.expectedPrice || '₹ On Request',
        priceNumeric: Number(String(sub.expectedPrice).replace(/[^\d]/g, '')) || 8500000,
        priceUnit: 'Direct Owner',
        location: `${sub.locality}, Bengaluru`,
        locality: sub.locality,
        sqft: parseInt(sub.area, 10) || 1200,
        beds: 3,
        baths: 3,
        parking: 1,
        agent: cmsData.company.contactPerson,
        posted: 'Just Published',
        image: 'assets/images/hero-villa-1.jpg',
        gallery: ['assets/images/hero-villa-1.jpg'],
        description: sub.notes || `Submitted by ${sub.ownerName} in ${sub.locality}.`,
        amenities: ['Verified Owner Listing', 'Contact Namma Bhoomi for Site Visit'],
        yearBuilt: 'Ready',
        facing: 'Available on Request',
        plotSize: `${sub.area} Sq Ft`
      });
      sub.status = 'Published';
      setList(SUB_KEY, subs);
      persistCms('Published submission directly to live Property Listings!');
    }));
    host.querySelectorAll('[data-sub-del]').forEach(b => b.addEventListener('click', () => {
      subs.splice(Number(b.getAttribute('data-sub-del')), 1);
      setList(SUB_KEY, subs);
      updateBadges();
      renderActiveTab();
      toast('Submission removed.');
    }));
  }

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('#admin-nav .admin-nav-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-tab') === tab));
    const activeBtn = document.querySelector(`#admin-nav .admin-nav-btn[data-tab="${tab}"]`);
    const titleEl = document.getElementById('admin-page-title');
    if (titleEl && activeBtn) titleEl.textContent = activeBtn.childNodes[0].textContent.trim();
    renderActiveTab();
  }

  function renderActiveTab() {
    const host = document.getElementById('admin-tab-body');
    if (!host) return;
    if (activeTab === 'overview') renderOverview(host);
    else if (activeTab === 'company') renderCompanyTab(host);
    else if (activeTab === 'socials') renderSocialsTab(host);
    else if (activeTab === 'inquiries') renderInquiriesTab(host);
    else if (COLLECTION_CONFIG[activeTab]) renderCollectionTab(host, activeTab);
  }

  function showDashboard() {
    document.getElementById('admin-login-screen').style.display = 'none';
    document.getElementById('admin-shell').classList.add('active');
    updateBadges();
    renderActiveTab();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const isAuth = (() => { try { return sessionStorage.getItem(AUTH_KEY) === '1'; } catch (_) { return false; } })();
    if (isAuth) showDashboard();

    document.getElementById('admin-login-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('admin-email').value.trim().toLowerCase();
      const pass = document.getElementById('admin-pass').value;
      if (email === getAdminEmail() && pass === getAdminPass()) {
        try { sessionStorage.setItem(AUTH_KEY, '1'); } catch (_) {}
        document.getElementById('admin-login-error').classList.remove('show');
        showDashboard();
      } else {
        document.getElementById('admin-login-error').classList.add('show');
      }
    });

    document.getElementById('admin-logout-btn')?.addEventListener('click', () => {
      try { sessionStorage.removeItem(AUTH_KEY); } catch (_) {}
      location.reload();
    });

    document.querySelectorAll('#admin-nav .admin-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });

    document.getElementById('admin-modal-close')?.addEventListener('click', () => {
      document.getElementById('admin-modal')?.classList.remove('open');
    });

    document.getElementById('reset-defaults-btn')?.addEventListener('click', () => {
      localStorage.removeItem(CMS_KEY);
      cmsData = JSON.parse(JSON.stringify(window.NAMMA_BHOOMI_DEFAULTS));
      window.NAMMA_BHOOMI_DATA = JSON.parse(JSON.stringify(cmsData));
      updateBadges();
      renderActiveTab();
      toast('Reset CMS content back to repository defaults.');
    });
  });
})();

