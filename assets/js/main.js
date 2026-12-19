
(function() {
  "use strict";

  // Prevent the browser from restoring scroll on history navigation (helps avoid unexpected jumps on reload)
  try {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  } catch (e) {
    // ignore
  }

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    const isOpen = document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
    mobileNavToggleBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNavToggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Set dynamic footer year
   */
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.copyright-year').forEach((yearEl) => {
      yearEl.textContent = new Date().getFullYear();
    });
  });

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 320,
      easing: 'ease-out-cubic',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox',
    width: '900px',
    height: '560px',
    closeOnOutsideClick: true,
    openEffect: 'zoom',
    closeEffect: 'fade',
    zoomable: true,
    draggable: true
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  /**
   * Init Bootstrap tooltips for elements with data-bs-toggle="tooltip"
   */
  function initTooltips() {
    try {
      const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
      tooltipTriggerList.forEach(function (el) {
        try { new bootstrap.Tooltip(el); } catch (e) { /* ignore if bootstrap Tooltip not present */ }
      });
    } catch (e) { /* ignore */ }
  }
  window.addEventListener('load', initTooltips);

  window.addEventListener("load", initSwiper);

  // Populate contact modal product select and wire modal prefilling
  function initContactModal() {
    try {
      const select = document.getElementById('contact-product-select');
      if (!select) return;
      // Clear any existing options
      select.innerHTML = '';
      const productsList = (typeof window !== 'undefined' && Array.isArray(window.products)) ? window.products : [];
      // Add placeholder
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = 'Select product (or open from product page)';
      select.appendChild(placeholder);
      productsList.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.name || p.id;
        select.appendChild(opt);
      });

      const contactModalEl = document.getElementById('contactModal');
      if (!contactModalEl) return;
      contactModalEl.addEventListener('show.bs.modal', function (event) {
        try {
          const trigger = event.relatedTarget;
          const pid = trigger && trigger.dataset ? trigger.dataset.productId : null;
          const pname = trigger && trigger.dataset ? trigger.dataset.productName : null;
          const idEl = document.getElementById('contact-product-id');
          const nameEl = document.getElementById('contact-product-name');
          const qtyEl = document.getElementById('contact-quantity');
          const prodSelect = document.getElementById('contact-product-select');
          const conductor = document.getElementById('contact-conductor');
          const voltage = document.getElementById('contact-voltage');
          const activeProductId = pid || (idEl && idEl.value) || '';

          // Only overwrite product fields when the trigger explicitly supplies them.
          if (pid && idEl) idEl.value = pid;
          if (pname && nameEl) nameEl.value = pname;

          // If product id present, select it in dropdown
          if (pid && prodSelect) {
            prodSelect.value = pid;
          }

          // If pid matched a product, prefill conductor/voltage selects.
          const prod = productsList.find(x => String(x.id) === String(activeProductId)) || null;
          const conductorOptions = (prod && prod.material) ? [prod.material] : Array.from(new Set(productsList.map(p => p.material).filter(Boolean)));
          const voltageOptions = (prod && prod.voltage) ? [prod.voltage] : Array.from(new Set(productsList.map(p => p.voltage).filter(Boolean)));

          if (conductor) {
            conductor.innerHTML = '';
            conductorOptions.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; conductor.appendChild(o); });
            if (prod && prod.material) conductor.value = prod.material;
          }
          if (voltage) {
            voltage.innerHTML = '';
            voltageOptions.forEach(v => { const o = document.createElement('option'); o.value = v; o.textContent = v; voltage.appendChild(o); });
            if (prod && prod.voltage) voltage.value = prod.voltage;
          }

          // If the user opened modal from product-detail page (no trigger), try to use hidden fields already set
          if (!pid && prodSelect && activeProductId) {
            prodSelect.value = activeProductId;
          }

        } catch (e) { /* ignore */ }
      });
    } catch (e) { /* ignore */ }
  }
  window.addEventListener('load', initContactModal);

  // AJAX submit for contact/quote form (keeps user on page, shows feedback, auto-closes modal)
  function initContactFormAjax() {
    try {
      const form = document.getElementById('quote-form');
      if (!form) return;
      // If the form action targets web3forms (external email service), do not intercept — allow native submit
      const actionUrl = (form.getAttribute('action') || '').toLowerCase();
      if (actionUrl.includes('web3forms.com') || actionUrl.includes('app.web3forms.com')) return;

      form.addEventListener('submit', async function (ev) {
        ev.preventDefault();
        const modal = form.closest('.modal');
        const submitBtn = form.querySelector('button[type="submit"]') || document.querySelector('button[form="quote-form"]');
        const originalBtnText = submitBtn ? submitBtn.innerHTML : null;

        // ensure a feedback container exists
        let feedback = modal ? modal.querySelector('.ajax-feedback') : null;
        if (!feedback) {
          feedback = document.createElement('div');
          feedback.className = 'ajax-feedback mb-3';
          form.parentNode.insertBefore(feedback, form);
        }
        feedback.innerHTML = '';

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Sending...';
        }

        try {
          const data = new FormData(form);
          const response = await fetch(form.action || 'forms/contact.php', { method: 'POST', body: data });
          if (!response.ok) throw new Error('Server error');
          let json = null;
          try { json = await response.json(); } catch (e) { /* not JSON */ }

          // Show success
          const successMsg = (json && json.message) ? json.message : 'Request sent — we will contact you shortly.';
          feedback.innerHTML = `<div class="alert alert-success" role="alert">${successMsg}</div>`;

          // Reset form (keep product selection if user prefers)
          form.reset();

          // Auto-close modal after short delay
          setTimeout(() => {
            try {
              if (modal) {
                const bsModal = bootstrap.Modal.getInstance(modal) || new bootstrap.Modal(modal);
                bsModal.hide();
              }
            } catch (e) { /* ignore */ }
            feedback.innerHTML = '';
            if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = originalBtnText; }
          }, 2200);
        } catch (err) {
          console.error('Contact form AJAX submit failed', err);
          feedback.innerHTML = `<div class="alert alert-danger" role="alert">Submission failed. Please try again or email us directly at ampireindustries@gmail.com</div>`;
          if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = originalBtnText; }
        }
      });
    } catch (e) { /* ignore */ }
  }
  window.addEventListener('load', initContactFormAjax);

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    // Avoid auto-scrolling when the page was reloaded (prevents jump-to-hash on refresh)
    try {
      let navType = null;
      if (performance && typeof performance.getEntriesByType === 'function') {
        const entries = performance.getEntriesByType('navigation');
        if (entries && entries[0]) navType = entries[0].type; // 'navigate'|'reload'|'back_forward'|
      }
      // Fallback for older browsers
      if (!navType && performance && performance.navigation) {
        navType = performance.navigation.type === 1 ? 'reload' : 'navigate';
      }
      // do not perform auto-scroll on reload
      if (navType === 'reload') return;
      // Also skip automatic hash scrolling for the Similar Products anchor which we handle in-page.
      if (window.location.hash === '#similar-products') return;
    } catch (err) {
      // ignore and continue
    }

    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();