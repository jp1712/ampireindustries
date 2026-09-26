// assets/js/products/product-detail.js
document.addEventListener("DOMContentLoaded", function () {
  // safe helper
  const $ = id => document.getElementById(id);

  // --- Get productId from URL or fallback to first product ---
  const productsSource = (typeof window !== 'undefined' && Array.isArray(window.products))
    ? window.products
    : (typeof products !== 'undefined' && Array.isArray(products) ? products : []);

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");
  const product = productId ? productsSource.find(p => p.id === productId) : productsSource[0] || null;

  if (!product) {
    console.error("product-detail.js: product not found for id:", productId, "available ids:", productsSource.map(p => p.id).join(','));
    if (typeof window !== 'undefined' && window.location) {
      // Redirect to homepage and include missingProduct param so the homepage can show a helpful alert
      const target = 'index.html?missingProduct=' + encodeURIComponent(productId || '');
      window.location.replace(target);
    }
    return;
  }
  console.debug("product-detail.js: Loaded product:", product);

  // --- Safe setters ---
  const setText = (id, txt) => { const el = $(id); if (el) el.textContent = txt; };
  const setHTML = (el, html) => { if (!el) return; el.innerHTML = html; };
  const appendChildSafe = (el, child) => { if (el) el.appendChild(child); };

  // --- Header / Basic fields ---
  setText("product-name", product.name || "");
  document.title = product.name ? `${product.name} | Ampire Industries` : document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && product.description) {
    metaDesc.content = product.description;
  }
  setText("product-name-breadcrumb", product.name || "");
  setText("product-category-info", product.category || "");
  setText("product-description", product.description || "");
  // small summary fields (visible card)
  setText("product-name-mini", product.name || "");
  setText("product-short-desc", product.description || "");
  const setIfExists = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val || ''; };
  setIfExists('product-material', product.material || 'Aluminum');
  setIfExists('product-voltage', product.voltage || '600V');
  setIfExists('product-availability', product.availability || 'In stock / Made to order');

  // Hide hero meta card if product provides no overview data
  try {
    const heroMeta = document.querySelector('.product-meta-card');
    const hasOverview = (product.material || product.voltage || (Array.isArray(product.standards) && product.standards.length));
    if (heroMeta && !hasOverview) {
      heroMeta.style.display = 'none';
    }
  } catch (e) { /* ignore */ }

  const heroChipRow = document.getElementById('product-hero-chips');
  if (heroChipRow) {
    heroChipRow.innerHTML = '';
    const addChip = (icon, text) => {
      if (!text) return;
      const chip = document.createElement('span');
      chip.className = 'hero-chip';
      chip.innerHTML = `${icon} ${text}`;
      heroChipRow.appendChild(chip);
    };
    addChip('<i class="bi bi-tags"></i>', product.category);
    addChip('<i class="bi bi-lightning-charge"></i>', product.voltage);
    addChip('<i class="bi bi-droplet-half"></i>', product.material);
  }

  const availabilityEl = document.getElementById('product-availability');
  if (availabilityEl) {
    availabilityEl.textContent = product.availability || 'In stock / Made to order';
  }

  const heroSection = document.querySelector('.product-hero');
  if (heroSection && Array.isArray(product.images) && product.images[0]) {
    heroSection.style.backgroundImage = `linear-gradient(180deg, rgba(9, 45, 19, 0.88), rgba(25, 86, 41, 0.82)), url('${product.images[0]}')`;
    heroSection.style.backgroundSize = 'cover';
    heroSection.style.backgroundPosition = 'center';
  }

  const galleryCaption = document.getElementById('product-gallery-caption');
  if (galleryCaption) {
    galleryCaption.textContent = Array.isArray(product.images) && product.images.length
      ? `Product images (${product.images.length}) — click to enlarge.`
      : 'Product images will display here once available.';
  }

  const mainCaption = document.getElementById('product-main-caption');
  const setMainCaption = index => {
    if (!mainCaption) return;

    const count = Array.isArray(product.images) ? product.images.length : 0;
    const typeLabel = product.category || product.name || 'Product';
    const imageLabel = count > 1
      ? `Image ${index + 1} of ${count}`
      : (product.voltage ? `${product.voltage} view` : 'Single view');

    mainCaption.textContent = `${typeLabel} • ${imageLabel}`;
  };

  // Remove unstructured features/standards UI — keep page focused on structured spec tables
  const featuresList = $("product-features");
  if (featuresList) {
    featuresList.style.display = 'none';
  }
  const standardsContainer = $("standards-list");
  if (standardsContainer) {
    standardsContainer.style.display = 'none';
  }

  // quick-specs and preview removed to avoid duplicates; full details render in right column

  // --- Gallery (thumbnails + main) ---
  const thumbsWrapper = $("thumbs-wrapper");
  const mainWrapper = $("main-wrapper");

  if (thumbsWrapper && mainWrapper && Array.isArray(product.images) && product.images.length) {
    thumbsWrapper.innerHTML = "";
    mainWrapper.innerHTML = "";

    product.images.forEach((img, i) => {
      // Thumbnail slide
      const tSlide = document.createElement("div");
      tSlide.className = "swiper-slide";
      tSlide.innerHTML = `<img src="${img}" alt="${product.name} thumbnail ${i+1}" loading="lazy" title="${product.name} thumbnail ${i+1}" aria-label="${product.name} thumbnail ${i+1}"><span class="thumb-caption">${i + 1}</span>`;
      thumbsWrapper.appendChild(tSlide);

      // Main slide (wrap with glightbox anchor)
      const mSlide = document.createElement("div");
      mSlide.className = "swiper-slide";
      mSlide.innerHTML = `
        <a href="${img}" class="glightbox" data-gallery="product-gallery" title="${product.name} image ${i+1}" aria-label="Open ${product.name} image ${i+1}">
          <img src="${img}" alt="${product.name} image ${i+1}" loading="lazy" title="${product.name} image ${i+1}">
        </a>`;
      mainWrapper.appendChild(mSlide);
    });
  } else {
    // If no wrappers or images, show a single placeholder slide (keeps layout safe)
    if (mainWrapper && mainWrapper.children.length === 0) {
      mainWrapper.innerHTML = `<div class="swiper-slide"><img src="assets/img/products/placeholder.jpg" alt="No image"></div>`;
    }
  }

  // --- Helper to build property/value table ---
  function buildPropValueTable(data) {
    if (!Array.isArray(data) || data.length === 0) return null;
    const table = document.createElement("table");
    table.className = "table table-bordered align-middle";
    table.innerHTML = `<thead class="table-light"><tr><th>Property</th><th>Value</th></tr></thead>`;
    const tbody = document.createElement("tbody");
    data.forEach(r => {
      const tr = document.createElement("tr");
      const td1 = document.createElement("td");
      td1.textContent = r.property ?? "";
      const td2 = document.createElement("td");
      td2.textContent = r.value ?? "";
      tr.appendChild(td1);
      tr.appendChild(td2);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    return table;
  }

  // --- Tabs: map product data to the existing tab panes in your HTML
  // Your HTML tab IDs are: size, insulation, applications, packing
  // We'll replace the tab content only when product data exists (keeps backup static layout otherwise)

  // 1) Size section -> render the specTables provided by the product data
  (function fillSize() {
    const section = $("size");
    if (!section) return;
    const container = section.querySelector('div') || section;
    container.innerHTML = "";

    if (Array.isArray(product.specTables) && product.specTables.length) {
      product.specTables.forEach(tableData => {
        const title = document.createElement('h5');
        title.className = 'mb-3';
        title.textContent = tableData.title || 'Specification';
        container.appendChild(title);

        const table = document.createElement('table');
        table.className = 'table table-borderless mb-4';
        const thead = document.createElement('thead');
        thead.className = 'table-light';
        thead.innerHTML = '<tr>' + (tableData.headers || []).map(header => `<th>${header}</th>`).join('') + '</tr>';
        table.appendChild(thead);

        const tbody = document.createElement('tbody');
        (tableData.rows || []).forEach(row => {
          const tr = document.createElement('tr');
          row.forEach(cell => {
            const td = document.createElement('td');
            td.textContent = cell || '';
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        });
        table.appendChild(tbody);
        container.appendChild(table);
      });
    } else {
      container.innerHTML = '<p class="text-muted">Technical product specifications are not available for this item.</p>';
    }
    // If right-column spec panel exists, mirror content there and hide the lower original to emphasize specs
    try {
      const rightSpecs = document.getElementById('product-technical-specs');
      if (rightSpecs) {
        rightSpecs.innerHTML = '';
        // clone children from container
        Array.from(container.childNodes).forEach(n => rightSpecs.appendChild(n.cloneNode(true)));
        // add highlighting wrapper style
        rightSpecs.classList.add('p-3');
        rightSpecs.style.background = '#ffffff';
        rightSpecs.style.borderRadius = '12px';
        rightSpecs.style.boxShadow = '0 10px 28px rgba(18,60,24,0.06)';
        rightSpecs.style.color = '#1f3d25';
        // hide original lower specs to avoid duplication
        const specsSection = document.getElementById('specifications');
        if (specsSection) {
          specsSection.style.display = 'none';
        }
      }
    } catch (e) { /* ignore */ }
  })();

  // 2) Insulation section -> show product standards and insulation notes only
  (function fillInsulation() {
    const container = document.getElementById('insulation-content') || (function(){ const sec = $("insulation"); return sec ? sec.querySelector('div') : null; })();
    if (!container) return;
    container.innerHTML = "";

    const intro = document.createElement('p');
    intro.className = 'text-muted mb-3';
    intro.textContent = 'Insulation is selected to match the product class and application, with every wire built to applicable industry standards.';
    container.appendChild(intro);

    if (Array.isArray(product.standards) && product.standards.length) {
      const stdWrap = document.createElement('div');
      stdWrap.className = 'product-standards';
      product.standards.forEach(s => {
        const b = document.createElement('span');
        b.className = 'badge bg-light text-dark border';
        b.textContent = (s.property ? s.property + ': ' : '') + (s.value || '');
        stdWrap.appendChild(b);
      });
      container.appendChild(stdWrap);
    }
  })();

  (function initSwipersAndLightbox() {
    try {
      // Destroy previous instances if present
      try { if (window.thumbsSwiper && typeof window.thumbsSwiper.destroy === 'function') window.thumbsSwiper.destroy(true, true); } catch(e) { /* ignore */ }
      try { if (window.mainSwiper && typeof window.mainSwiper.destroy === 'function') window.mainSwiper.destroy(true, true); } catch(e) { /* ignore */ }
      if (typeof Swiper === 'function') {
        // Thumbs swiper (vertical on desktop, horizontal on small screens)
        window.thumbsSwiper = new Swiper('#product-thumbs', {
          spaceBetween: 8,
          slidesPerView: Math.min(5, Array.isArray(product.images) ? product.images.length : 5),
          watchSlidesProgress: true,
          centeredSlides: false,
          slideToClickedSlide: true,
          direction: window.innerWidth >= 992 ? 'vertical' : 'horizontal',
          breakpoints: {
            0: { direction: 'horizontal', slidesPerView: Math.min(4, Array.isArray(product.images) ? product.images.length : 4) },
            576: { direction: 'horizontal', slidesPerView: Math.min(4, Array.isArray(product.images) ? product.images.length : 4) },
            992: { direction: 'vertical', slidesPerView: Math.min(5, Array.isArray(product.images) ? product.images.length : 5) }
          }
        });

        // Main swiper with thumbs controller
        window.mainSwiper = new Swiper('#product-main', {
          spaceBetween: 12,
          pagination: { el: '#product-main .swiper-pagination', clickable: true },
          navigation: { nextEl: '#product-main .swiper-button-next', prevEl: '#product-main .swiper-button-prev' },
          thumbs: { swiper: window.thumbsSwiper },
          keyboard: { enabled: true },
          loop: false,
          preloadImages: true,
        });
        if (window.mainSwiper && typeof setMainCaption === 'function') {
          setMainCaption(window.mainSwiper.realIndex || 0);
          window.mainSwiper.on('slideChange', () => setMainCaption(window.mainSwiper.realIndex));
        }
      }
    } catch (err) {
      console.warn('product-detail.js: Swiper init failed:', err);
    }

    // GLightbox init (destroy previous safe)
    try {
      if (window.lightbox && typeof window.lightbox.destroy === 'function') {
        try { window.lightbox.destroy(); } catch (e) { /* ignore */ }
      }
      if (typeof GLightbox === 'function') {
        window.lightbox = GLightbox({ selector: '.glightbox' });
      }
    } catch (e) {
      console.warn('product-detail.js: GLightbox init failed:', e);
    }
  })();

  // Prefill contact modal fields when opened
  try {
    const contactModal = document.getElementById('contactModal');
    if (contactModal) {
      contactModal.addEventListener('show.bs.modal', function (event) {
        const idEl = document.getElementById('contact-product-id');
        const nameEl = document.getElementById('contact-product-name');
        const prodSelect = document.getElementById('contact-product-select');
        const conductor = document.getElementById('contact-conductor');
        const voltage = document.getElementById('contact-voltage');
        if (idEl) idEl.value = product.id || '';
        if (nameEl) nameEl.value = product.name || '';
        if (prodSelect) prodSelect.value = product.id || '';
        if (conductor && product.material) {
          conductor.innerHTML = '';
          const o = document.createElement('option'); o.value = product.material; o.textContent = product.material; conductor.appendChild(o);
          conductor.value = product.material;
        }
        if (voltage && product.voltage) {
          voltage.innerHTML = '';
          const o2 = document.createElement('option'); o2.value = product.voltage; o2.textContent = product.voltage; voltage.appendChild(o2);
          voltage.value = product.voltage;
        }
      });
    }
  } catch (e) { /* ignore if bootstrap modal event not available */ }

  // --- Inject product JSON-LD (for SEO) ---
  try {
    // Remove previous if present
    const prev = document.getElementById('product-jsonld');
    if (prev) prev.remove();
    const json = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      'name': product.name || '',
      'description': product.description || '',
      'image': Array.isArray(product.images) ? product.images.map(i => (location.origin + '/' + i).replace(/([^:]\/\/)/, 'http://').replace(/\/\//g,'/')) : [],
      'sku': product.id || undefined,
      'brand': { '@type': 'Organization', 'name': 'Ampire Industries' },
      'category': product.category || undefined
    };
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.id = 'product-jsonld';
    s.text = JSON.stringify(json);
    document.head.appendChild(s);
  } catch (e) {
    console.warn('product-detail.js: JSON-LD injection failed:', e);
  }

  // --- Populate sticky CTA product name if present ---
  try {
    const ctaName = document.getElementById('cta-product-name');
    if (ctaName) ctaName.textContent = product.name || '';
  } catch (e) { /* ignore */ }

  // --- Safe handler for 'Explore' anchor that points to #similar-products ---
  try {
    // Use delegated/specific handler to prevent the browser from setting location.hash on load/refresh
    const exploreAnchors = Array.from(document.querySelectorAll('a')).filter(a => a.getAttribute('href') === '#similar-products' || a.getAttribute('data-target') === '#similar-products');
    exploreAnchors.forEach(a => {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        const target = document.getElementById('similar-products');
        if (!target) return;
        // Smooth scroll but do not change URL (no hash)
        const scrollMarginTop = parseInt(getComputedStyle(target).scrollMarginTop) || 0;
        window.scrollTo({ top: target.offsetTop - scrollMarginTop, behavior: 'smooth' });
      });
    });
  } catch (e) {
    // ignore
  }

  // --- Dev-only diagnostic: log hash & navigation info when ?debugHash is present ---
  try {
    const debug = new URLSearchParams(window.location.search).has('debugHash');
    if (debug) {
      let navType = 'unknown';
      try {
        const entries = performance.getEntriesByType && performance.getEntriesByType('navigation');
        if (entries && entries[0]) navType = entries[0].type;
        else if (performance && performance.navigation) navType = performance.navigation.type === 1 ? 'reload' : 'navigate';
      } catch (e) { /* ignore */ }
      console.info('product-detail.js debug: initial location.hash=', window.location.hash, ' navType=', navType);
    }
  } catch (e) { /* ignore */ }

}); // end DOMContentLoaded
