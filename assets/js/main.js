/* ==========================================================================
   VANCE STUDIO — Interactions & Dynamic Case Study Hydration
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     0. Preloader 3D Stage Curtain Draw & Staggered Hero Reveal
     ------------------------------------------------------------------------ */
  const stageCurtains = document.getElementById('stage-curtains');
  if (stageCurtains) {
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        stageCurtains.classList.add('is-open');
        document.body.classList.add('is-loaded');
      }, 420);
    });
  } else {
    document.body.classList.add('is-loaded');
  }

  /* ------------------------------------------------------------------------
     0c. Recent Commissions Auto-Advancing Mini-Carousels (No Pagination)
     ------------------------------------------------------------------------ */
  const miniCarousels = document.querySelectorAll('[data-mini-carousel]');
  miniCarousels.forEach((carousel) => {
    const slides = carousel.querySelectorAll('.mini-carousel__slide');
    if (slides.length < 2) return;

    const intervalMs = Number(carousel.dataset.miniCarousel) || 4800;
    let index = 0;

    const tick = () => {
      index = (index + 1) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
    };

    let timer = window.setInterval(tick, intervalMs);
    const parentCard = carousel.closest('.work-card');
    if (parentCard) {
      parentCard.addEventListener('mouseenter', () => window.clearInterval(timer));
      parentCard.addEventListener('mouseleave', () => {
        timer = window.setInterval(tick, intervalMs);
      });
    }
  });

  /* ------------------------------------------------------------------------
     0b. Hero Project Carousel
     ------------------------------------------------------------------------ */
  const heroCarousel = document.querySelector('[data-hero-carousel]');
  if (heroCarousel) {
    const slides = heroCarousel.querySelectorAll('.hero__slide');
    const dots = heroCarousel.querySelectorAll('.hero__dot');
    const prevBtn = heroCarousel.querySelector('.hero__arrow--prev');
    const nextBtn = heroCarousel.querySelector('.hero__arrow--next');
    let currentIndex = 0;
    let autoTimer = null;

    const goToSlide = (idx) => {
      currentIndex = (idx + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === currentIndex));
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === currentIndex);
        dot.setAttribute('aria-selected', String(i === currentIndex));
      });
    };

    const restartAuto = () => {
      if (autoTimer) window.clearInterval(autoTimer);
      autoTimer = window.setInterval(() => goToSlide(currentIndex + 1), 6500);
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        restartAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        restartAuto();
      });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goToSlide(i);
        restartAuto();
      });
    });

    restartAuto();
  }

  /* ------------------------------------------------------------------------
     1. Header Scroll Transition & Slide-Up / Slide-Down Behavior
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  let lastScrollY = window.scrollY;

  const handleHeaderScroll = () => {
    if (!header) return;
    const currentScrollY = window.scrollY;

    if (currentScrollY > 60) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }

    if (document.body.classList.contains('menu-open') || currentScrollY <= 84) {
      header.classList.remove('is-hidden');
    } else if (currentScrollY > lastScrollY + 4) {
      header.classList.add('is-hidden');
    } else if (currentScrollY < lastScrollY - 4) {
      header.classList.remove('is-hidden');
    }

    lastScrollY = currentScrollY;
  };

  if (header) {
    handleHeaderScroll();
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Full-Screen Burgundy Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');

  if (menuToggle && mobileDrawer) {
    const closeMenu = () => {
      document.body.classList.remove('menu-open');
      mobileDrawer.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      document.body.classList.toggle('menu-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll Reveals (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal, .reveal--clip, .reveal--slide-left, .reveal--slide-right');
  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     4. Portfolio Filtering (projects.html)
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectsGrid = document.querySelector('.projects-grid');
  const projectCards = document.querySelectorAll('.projects-grid .work-card');

  if (filterButtons.length > 0 && projectsGrid && projectCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        filterButtons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        projectsGrid.classList.add('is-filtering');

        window.setTimeout(() => {
          projectCards.forEach((card) => {
            const category = card.dataset.category;
            const shouldShow = filter === 'all' || category === filter;
            card.classList.toggle('is-hidden', !shouldShow);
          });
          projectsGrid.classList.remove('is-filtering');
        }, 240);
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Case Study Population (project-detail.html)
     ------------------------------------------------------------------------ */
  const caseRoot = document.querySelector('[data-case-study]');
  if (caseRoot) {
    const PROJECTS = {
      herengracht: {
        index: '01 — RESIDENTIAL',
        title: 'Herengracht Townhouse',
        location: 'Amsterdam, NL',
        year: '2026',
        scope: 'Full Architecture & Turnkey',
        area: '420 m²',
        heroImage: 'assets/images/herengracht.jpg',
        heroAlt: 'Herengracht Townhouse living room with cream limewash walls and burgundy mohair sofa',
        cropImage: 'assets/images/detail-stair.jpg',
        cropAlt: 'Sculptural curved plaster staircase inside Herengracht Townhouse',
        gallery: [
          { src: 'assets/images/detail-kitchen.jpg', alt: 'Herengracht Townhouse smoked oak and travertine kitchen' },
          { src: 'assets/images/detail-stair.jpg', alt: 'Herengracht Townhouse curved plaster staircase' },
          { src: 'assets/images/detail-salon.jpg', alt: 'Herengracht Townhouse private reading nook with burgundy mohair' },
          { src: 'assets/images/detail-bath.jpg', alt: 'Herengracht Townhouse honed limestone bathroom' }
        ],
        briefHeading: 'Restoring canal-house grandeur with quiet restraint.',
        paragraphs: [
          'Behind an eighteenth-century brick facade on the Herengracht, the brief called for a serene primary residence that honoured historic proportions without feeling like a museum. We stripped away decades of compartmentalized partitions to restore long sightlines from the front canal salon to the private garden.',
          'Warm cream limewash tempers the northern Dutch light, while smoked oak herringbone floors and honed travertine hearths anchor the rooms in tactile permanence. Custom burgundy mohair seating introduces a quiet, enveloping warmth.'
        ],
        materials: [
          { name: 'Smoked Oak', swatch: '#5E4634', note: 'Wide-plank herringbone parquet finished in matte natural oil.' },
          { name: 'Cream Limewash', swatch: '#EFEAE0', note: 'Hand-troweled mineral plaster softening the canal daylight.' },
          { name: 'Honed Travertine', swatch: '#D6CCB9', note: 'Monolithic low tables and carved fireplace surrounds.' },
          { name: 'Burgundy Mohair', swatch: '#4B1C23', note: 'Deep pile upholstery lending acoustic and visual warmth.' }
        ],
        nextSlug: 'kustlijn',
        nextTitle: 'Villa Kustlijn'
      },
      kustlijn: {
        index: '02 — COASTAL TURNKEY',
        title: 'Villa Kustlijn',
        location: 'Noordwijk, NL',
        year: '2025',
        scope: 'Interior Architecture & Styling',
        area: '360 m²',
        heroImage: 'assets/images/kustlijn.jpg',
        heroAlt: 'Villa Kustlijn coastal retreat with pale travertine and raw brushed oak',
        cropImage: 'assets/images/detail-bath.jpg',
        cropAlt: 'Honed limestone spa bath inside Villa Kustlijn',
        gallery: [
          { src: 'assets/images/detail-bath.jpg', alt: 'Villa Kustlijn limestone bathroom overlooking the dunes' },
          { src: 'assets/images/detail-kitchen.jpg', alt: 'Villa Kustlijn brushed oak coastal kitchen' },
          { src: 'assets/images/detail-salon.jpg', alt: 'Villa Kustlijn linen-draped reading corner' },
          { src: 'assets/images/duin.jpg', alt: 'Villa Kustlijn dune terrace lounge' }
        ],
        briefHeading: 'A coastal sanctuary shaped by wind, salt air, and soft horizons.',
        paragraphs: [
          'Set just behind the dunes of Noordwijk, Villa Kustlijn was conceived as a year-round retreat for an international family. Every surface was chosen to weather gracefully alongside shifting North Sea light.',
          'Floor-to-ceiling linen drapery filters the coastal glare, while raw brushed oak joinery conceals all domestic utility behind seamless architectural planes. The result is an effortless dialogue between shelter and horizon.'
        ],
        materials: [
          { name: 'Brushed White Oak', swatch: '#C9B89D', note: 'Architectural wall paneling and bespoke kitchen cabinetry.' },
          { name: 'Belgian Linen', swatch: '#EAE4D7', note: 'Sheer, weighted drapery softening expansive sea views.' },
          { name: 'Pale Travertine', swatch: '#DDD4C5', note: 'Continuously laid flooring flowing onto sheltered terraces.' },
          { name: 'Aged Brass', swatch: '#A68966', note: 'Unlacquered hardware developing a natural coastal patina.' }
        ],
        nextSlug: 'atelier-oost',
        nextTitle: 'Atelier Oost'
      },
      'atelier-oost': {
        index: '03 — HOSPITALITY & STUDIO',
        title: 'Atelier Oost',
        location: 'Rotterdam, NL',
        year: '2026',
        scope: 'Concept, Joinery & Lighting',
        area: '215 m²',
        heroImage: 'assets/images/atelier-oost.jpg',
        heroAlt: 'Atelier Oost boutique salon with dark espresso timber and burgundy velvet banquette',
        cropImage: 'assets/images/detail-salon.jpg',
        cropAlt: 'Intimate burgundy mohair seating nook at Atelier Oost',
        gallery: [
          { src: 'assets/images/detail-salon.jpg', alt: 'Atelier Oost private consultation lounge' },
          { src: 'assets/images/detail-kitchen.jpg', alt: 'Atelier Oost hospitality espresso counter' },
          { src: 'assets/images/detail-stair.jpg', alt: 'Atelier Oost sculptural plaster circulation' },
          { src: 'assets/images/vondel.jpg', alt: 'Atelier Oost timber library study' }
        ],
        briefHeading: 'An intimate private salon for unhurried conversation and craft.',
        paragraphs: [
          'Located in a former industrial warehouse in Rotterdam, Atelier Oost serves as a private client salon and hospitality space. Rather than concealing the building’s structural rhythm, we framed it with deeply saturated, tactile interventions.',
          'Sculptural espresso-stained timber shelving houses curated objects, while a bespoke burgundy velvet banquette and warm brass sconces cast a low, welcoming glow from afternoon into evening.'
        ],
        materials: [
          { name: 'Espresso Timber', swatch: '#2E2521', note: 'Deeply stained ash shelving and architectural portal frames.' },
          { name: 'Burgundy Velvet', swatch: '#4B1C23', note: 'Tailored banquette seating with quiet acoustic absorption.' },
          { name: 'Honed Limestone', swatch: '#C7BFB2', note: 'Monolithic reception and espresso bar counter.' },
          { name: 'Brushed Brass', swatch: '#A68966', note: 'Custom architectural sconces casting warm ambient light.' }
        ],
        nextSlug: 'vondel',
        nextTitle: 'Maison Vondel'
      },
      vondel: {
        index: '04 — RESIDENTIAL',
        title: 'Maison Vondel',
        location: 'Amsterdam Zuid, NL',
        year: '2025',
        scope: 'Interior Architecture & Millwork',
        area: '290 m²',
        heroImage: 'assets/images/vondel.jpg',
        heroAlt: 'Maison Vondel dining and library room in Amsterdam Zuid',
        cropImage: 'assets/images/detail-kitchen.jpg',
        cropAlt: 'Smoked oak and travertine kitchen inside Maison Vondel',
        gallery: [
          { src: 'assets/images/detail-kitchen.jpg', alt: 'Maison Vondel custom kitchen island' },
          { src: 'assets/images/detail-stair.jpg', alt: 'Maison Vondel sculptural townhouse stair' },
          { src: 'assets/images/detail-salon.jpg', alt: 'Maison Vondel collector reading room' },
          { src: 'assets/images/detail-bath.jpg', alt: 'Maison Vondel limestone primary bath' }
        ],
        briefHeading: 'A quiet collector’s townhouse overlooking the Vondelpark.',
        paragraphs: [
          'Designed for a private art collector in Amsterdam Zuid, Maison Vondel balances gallery-grade clarity with domestic warmth. Custom smoked-walnut library shelving anchors the dining salon without overwhelming the morning light.',
          'A monolithic honed travertine table and aged-brass lighting fixtures establish a calm, tactile rhythm for both quiet mornings and unhurried evening gatherings.'
        ],
        materials: [
          { name: 'Smoked Walnut', swatch: '#4B362A', note: 'Floor-to-ceiling library joinery with concealed brass reveals.' },
          { name: 'Honed Travertine', swatch: '#D6CCB9', note: 'Custom architectural dining table and hearth plinth.' },
          { name: 'Mineral Plaster', swatch: '#F0EAE0', note: 'Soft matte walls tuned for natural park daylight.' },
          { name: 'Aged Brass', swatch: '#A68966', note: 'Hand-patinated pendant lighting and cabinet pulls.' }
        ],
        nextSlug: 'duin',
        nextTitle: 'Paviljoen Duin'
      },
      duin: {
        index: '05 — COASTAL TURNKEY',
        title: 'Paviljoen Duin',
        location: 'Bergen aan Zee, NL',
        year: '2026',
        scope: 'Full Turnkey Architecture',
        area: '310 m²',
        heroImage: 'assets/images/duin.jpg',
        heroAlt: 'Paviljoen Duin coastal lounge in Bergen aan Zee',
        cropImage: 'assets/images/kustlijn.jpg',
        cropAlt: 'Dune light and raw linen detail at Paviljoen Duin',
        gallery: [
          { src: 'assets/images/kustlijn.jpg', alt: 'Paviljoen Duin sunlit coastal pavilion wing' },
          { src: 'assets/images/detail-bath.jpg', alt: 'Paviljoen Duin monolithic stone bath' },
          { src: 'assets/images/detail-kitchen.jpg', alt: 'Paviljoen Duin oak and travertine kitchen' },
          { src: 'assets/images/detail-salon.jpg', alt: 'Paviljoen Duin fireside armchair nook' }
        ],
        briefHeading: 'Low-slung coastal architecture nestled into the Bergen dunes.',
        paragraphs: [
          'Paviljoen Duin was conceived as a grounded retreat where interior and landscape blur seamlessly. Raw limestone floors run continuously beneath warm oak ceiling beams, framing panoramic views of marram grass and sea sky.',
          'Textured cream bouclé seating and heavy Belgian linen drapery soften the acoustics and invite slow, restorative living through every season.'
        ],
        materials: [
          { name: 'Raw Limestone', swatch: '#CFC7BA', note: 'Large-format honed slabs extending onto sheltered terraces.' },
          { name: 'Natural Oak', swatch: '#B89F80', note: 'Exposed structural ceiling beams in matte soap finish.' },
          { name: 'Cream Bouclé', swatch: '#EFECE6', note: 'Deep low-profile lounge upholstery for tactile comfort.' },
          { name: 'Burgundy Wool', swatch: '#4B1C23', note: 'Woven throws and bespoke runner accents in the private wing.' }
        ],
        nextSlug: 'herengracht',
        nextTitle: 'Herengracht Townhouse'
      }
    };

    const params = new URLSearchParams(window.location.search);
    const key = params.get('project');
    const data = PROJECTS[key] || PROJECTS.herengracht;

    document.title = `${data.title} — Vance Studio`;

    const setText = (selector, value) => {
      const el = caseRoot.querySelector(selector);
      if (el) el.textContent = value;
    };

    setText('[data-field="index"]', data.index);
    setText('[data-field="title"]', data.title);
    setText('[data-field="location"]', data.location);
    setText('[data-field="year"]', data.year);
    setText('[data-field="scope"]', data.scope);
    setText('[data-field="area"]', data.area);
    setText('[data-field="brief-heading"]', data.briefHeading);

    const heroImg = caseRoot.querySelector('[data-field="hero-img"]');
    if (heroImg) {
      heroImg.src = data.heroImage;
      heroImg.alt = data.heroAlt;
    }

    const cropImg = caseRoot.querySelector('[data-field="crop-img"]');
    if (cropImg) {
      cropImg.src = data.cropImage;
      cropImg.alt = data.cropAlt;
    }

    const bodyContainer = caseRoot.querySelector('[data-field="paragraphs"]');
    if (bodyContainer) {
      bodyContainer.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join('');
    }

    const galleryContainer = caseRoot.querySelector('[data-field="gallery"]');
    if (galleryContainer && Array.isArray(data.gallery)) {
      galleryContainer.innerHTML = data.gallery
        .map(
          (item) => `
          <figure class="case-gallery__item">
            <img src="${item.src}" alt="${item.alt}" loading="lazy" />
          </figure>
        `
        )
        .join('');
    }

    const materialsContainer = caseRoot.querySelector('[data-field="materials"]');
    if (materialsContainer) {
      materialsContainer.innerHTML = data.materials
        .map(
          (mat) => `
          <article class="material-card">
            <div class="material-card__swatch" style="background-color: ${mat.swatch};" aria-hidden="true"></div>
            <h3 class="material-card__name">${mat.name}</h3>
            <p class="material-card__note">${mat.note}</p>
          </article>
        `
        )
        .join('');
    }

    const nextLink = caseRoot.querySelector('[data-field="next-link"]');
    if (nextLink) {
      nextLink.href = `project-detail.html?project=${data.nextSlug}`;
      nextLink.textContent = `${data.nextTitle} →`;
    }
  }

  /* ------------------------------------------------------------------------
     6. FAQ Accordion (studio.html)
     ------------------------------------------------------------------------ */
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  if (faqTriggers.length > 0) {
    faqTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;

        faqTriggers.forEach((other) => {
          if (other !== trigger) {
            other.setAttribute('aria-expanded', 'false');
            const otherId = other.getAttribute('aria-controls');
            const otherPanel = otherId ? document.getElementById(otherId) : null;
            if (otherPanel) otherPanel.classList.remove('is-open');
          }
        });

        trigger.setAttribute('aria-expanded', String(!isExpanded));
        if (panel) panel.classList.toggle('is-open', !isExpanded);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Inline Confirmation (contact.html)
     ------------------------------------------------------------------------ */
  const inquiryForm = document.getElementById('inquiry-form');
  const formConfirmation = document.getElementById('form-confirmation');
  const guestNameSpan = document.getElementById('guest-name');

  if (inquiryForm && formConfirmation) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!inquiryForm.checkValidity()) {
        inquiryForm.reportValidity();
        return;
      }

      const nameInput = inquiryForm.querySelector('#full-name');
      const firstName = nameInput && nameInput.value.trim()
        ? nameInput.value.trim().split(/\s+/)[0]
        : 'there';

      if (guestNameSpan) {
        guestNameSpan.textContent = firstName;
      }

      inquiryForm.style.display = 'none';
      formConfirmation.classList.add('is-visible');
      formConfirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
})();
