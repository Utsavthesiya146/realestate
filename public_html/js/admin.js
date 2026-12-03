/**
 * Namma Bhoomi Properties — Full-Site CMS Admin Controller (/admin)
 */
(function () {
  const CMS_KEY = 'nb_cms_data';
  const AUTH_KEY = 'nb_admin_auth';
  const PASS_KEY = 'nb_admin_pass';
  const INQ_KEY = 'nb_inquiries';
  const SUB_KEY = 'nb_submissions';

  const ADMIN_EMAIL = 'admin@nammabhoomiproperties.com';
  const DEFAULT_PASS = 'NammaAdmin@2026';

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
    'assets/images/appraisal-banner.jpg',
    'assets/images/agent-1.jpg',
    'assets/images/agent-2.jpg',
    'assets/images/agent-3.jpg',
    'assets/images/agent-4.jpg'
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
      toast('Storage quota exceeded — export JSON or site-data.js.');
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
    const map = {
      'cnt-hero': cmsData.heroSlides.length,
      'cnt-services': cmsData.services.length,
      'cnt-properties': cmsData.properties.length,
      'cnt-agents': cmsData.agents.length,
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
        else out[f.name] = el.value.trim();
      });
      onSave(out);
      modal.classList.remove('open');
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
    agents: {
      title: 'Team & Consultants',
      key: 'agents',
      columns: [
        { label: 'Photo', render: r => `<img src="${escapeHtml(r.image)}" class="admin-thumb" alt="" />` },
        { label: 'Name & Role', render: r => `<strong>${escapeHtml(r.name)}</strong><br><small style="color:var(--beyot-muted)">${escapeHtml(r.role)}</small>` },
        { label: 'Specialty', render: r => escapeHtml(r.specialty) },
        { label: 'Contact', render: r => `${escapeHtml(r.phone)}<br><small>${escapeHtml(r.email)}</small>` }
      ],
      fields: [
        { name: 'name', label: 'Full Name', required: true },
        { name: 'role', label: 'Role / Designation', required: true },
        { name: 'specialty', label: 'Specialization', required: true },
        { name: 'experience', label: 'Experience', default: '8+ Years Experience' },
        { name: 'bio', label: 'Short Bio', type: 'textarea', required: true },
        { name: 'phone', label: 'Phone', default: '+91-98459-45381', required: true },
        { name: 'email', label: 'Email', default: 'info@nammabhoomiproperties.com', required: true },
        { name: 'image', label: 'Portrait Photo', type: 'image', default: 'assets/images/agent-1.jpg' }
      ]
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
          <h2>Quick Website Management</h2>
          <button type="button" class="btn btn-dark btn-xs" id="change-pass-btn">Change Admin Password</button>
        </div>
        <p style="color:var(--beyot-muted);font-size:14.5px">
          From this panel you control <strong>100% of Namma Bhoomi Properties</strong>: Company address, phone &amp; social media icons, Hero slides, Services (Homes for Sale, Commercial, Construction, Property Management, etc.), Property Listings, Consultants, Gallery photos, Guides, Testimonials, FAQs, and Customer Leads.
        </p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px">
          <button type="button" class="btn btn-primary btn-sm" data-jump="services">+ Manage Services</button>
          <button type="button" class="btn btn-dark btn-sm" data-jump="properties">+ Add / Edit Property</button>
          <button type="button" class="btn btn-outline btn-sm" data-jump="company">Edit Social Links &amp; Contact</button>
          <button type="button" class="btn btn-outline btn-sm" data-jump="inquiries">View Inquiries (${inqs.length + subs.length})</button>
        </div>
      </div>
    `;

    host.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => switchTab(b.getAttribute('data-jump'))));
    document.getElementById('change-pass-btn')?.addEventListener('click', () => {
      openModal('Change Admin Password', [
        { name: 'newPass', label: 'New Password (min 6 characters)', type: 'password', required: true }
      ], {}, vals => {
        if (vals.newPass && vals.newPass.length >= 6) {
          localStorage.setItem(PASS_KEY, vals.newPass);
          toast('Admin password updated!');
        } else {
          toast('Password must be at least 6 characters.');
        }
      });
    });
  }

  function renderCompanyTab(host) {
    const c = cmsData.company;
    const s = c.socials || {};
    host.innerHTML = `
      <div class="admin-card">
        <div class="admin-card-head"><h2>Company Information &amp; Social Media Icons</h2></div>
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

          <h3 style="font-size:16px;margin:14px 0 4px;padding-top:14px;border-top:1px solid var(--beyot-border)">Social Media Links (Header, Footer &amp; Contact Page)</h3>
          <div class="form-grid-2">
            <div class="form-field"><label>Facebook URL</label><input name="facebook" class="form-control" value="${escapeHtml(s.facebook || '')}" placeholder="https://facebook.com/..." /></div>
            <div class="form-field"><label>Instagram URL</label><input name="instagram" class="form-control" value="${escapeHtml(s.instagram || '')}" placeholder="https://instagram.com/..." /></div>
            <div class="form-field"><label>X (Twitter) URL</label><input name="twitter" class="form-control" value="${escapeHtml(s.twitter || '')}" placeholder="https://x.com/..." /></div>
            <div class="form-field"><label>YouTube URL</label><input name="youtube" class="form-control" value="${escapeHtml(s.youtube || '')}" placeholder="https://youtube.com/..." /></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:fit-content">Save Company &amp; Social Settings</button>
        </form>
      </div>
    `;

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
      cmsData.company.socials = {
        facebook: fd.get('facebook'),
        instagram: fd.get('instagram'),
        twitter: fd.get('twitter'),
        youtube: fd.get('youtube')
      };
      persistCms('Company details & social media links saved!');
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
    else if (activeTab === 'inquiries') renderInquiriesTab(host);
    else if (COLLECTION_CONFIG[activeTab]) renderCollectionTab(host, activeTab);
  }

  function downloadFile(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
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

    document.getElementById('fill-demo-creds')?.addEventListener('click', () => {
      document.getElementById('admin-email').value = ADMIN_EMAIL;
      document.getElementById('admin-pass').value = localStorage.getItem(PASS_KEY) || DEFAULT_PASS;
    });

    document.getElementById('admin-login-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const email = document.getElementById('admin-email').value.trim().toLowerCase();
      const pass = document.getElementById('admin-pass').value;
      const expectedPass = (() => { try { return localStorage.getItem(PASS_KEY) || DEFAULT_PASS; } catch (_) { return DEFAULT_PASS; } })();
      if (email === ADMIN_EMAIL && pass === expectedPass) {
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

    document.getElementById('download-site-data-btn')?.addEventListener('click', () => {
      const code = `/**\n * Namma Bhoomi Properties — Generated via Admin CMS Panel\n */\nwindow.NAMMA_BHOOMI_DATA = ${JSON.stringify(cmsData, null, 2)};\n\nwindow.NAMMA_BHOOMI_DEFAULTS = JSON.parse(JSON.stringify(window.NAMMA_BHOOMI_DATA));\ntry {\n  if (typeof localStorage !== 'undefined') {\n    const savedCms = localStorage.getItem('nb_cms_data');\n    if (savedCms) {\n      const parsed = JSON.parse(savedCms);\n      if (parsed && typeof parsed === 'object') {\n        Object.keys(parsed).forEach(key => {\n          if (key === 'company' && parsed.company) window.NAMMA_BHOOMI_DATA.company = Object.assign({}, window.NAMMA_BHOOMI_DATA.company, parsed.company);\n          else if (Array.isArray(parsed[key])) window.NAMMA_BHOOMI_DATA[key] = parsed[key];\n        });\n      }\n    }\n  }\n} catch (_) {}\n`;
      downloadFile('site-data.js', code, 'application/javascript');
      toast('Downloaded site-data.js — upload to public_html/js/site-data.js!');
    });

    document.getElementById('export-json-btn')?.addEventListener('click', () => {
      downloadFile('nammabhoomi-cms-backup.json', JSON.stringify(cmsData, null, 2), 'application/json');
      toast('Exported CMS backup JSON.');
    });

    document.getElementById('import-json-input')?.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (parsed && parsed.company && Array.isArray(parsed.services)) {
          cmsData = parsed;
          persistCms('Imported JSON backup and applied to website!');
        } else {
          toast('Invalid CMS JSON file.');
        }
      } catch (_) {
        toast('Could not parse JSON file.');
      }
      e.target.value = '';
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

