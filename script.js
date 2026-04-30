/* ============================================================
   HAVN STUDIO — script.js
   Scroll Reveals, Mobile Menu, Form Validation, Smooth Scroll,
   Cursor Spotlight, Floating Particles, Enhanced Animations
   ============================================================ */

(function () {
  'use strict';

  // --- Scroll Reveal with IntersectionObserver ---
  function initReveal() {
    var items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var delay = el.dataset.revealDelay || 0;
            setTimeout(function () {
              el.classList.add('revealed');
            }, delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    items.forEach(function (item, i) {
      item.style.transitionDelay = (i % 4) * 80 + 'ms';
      observer.observe(item);
    });
  }

  // --- Cursor Spotlight ---
  function initCursorSpotlight() {
    var spotlight = document.getElementById('cursor-spotlight');
    if (!spotlight) return;

    var mouseX = 0;
    var mouseY = 0;
    var spotX = 0;
    var spotY = 0;
    var isVisible = false;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        spotlight.classList.add('visible');
      }
    });

    document.addEventListener('mouseleave', function () {
      isVisible = false;
      spotlight.classList.remove('visible');
    });

    function animate() {
      spotX += (mouseX - spotX) * 0.08;
      spotY += (mouseY - spotY) * 0.08;
      spotlight.style.left = spotX + 'px';
      spotlight.style.top = spotY + 'px';
      requestAnimationFrame(animate);
    }
    animate();
  }

  // --- Floating Particles ---
  function initParticles() {
    var canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    var ctx = canvas.getContext('2d');
    var particles = [];
    var particleCount = 50;
    var dpr = window.devicePixelRatio || 1;

    function resize() {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr, dpr);
    }
    resize();
    window.addEventListener('resize', resize);

    function Particle() {
      this.reset();
    }
    Particle.prototype.reset = function () {
      this.x = Math.random() * window.innerWidth;
      this.y = Math.random() * window.innerHeight;
      this.size = Math.random() * 1.5 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.3 + 0.05;
      this.fadeDir = Math.random() > 0.5 ? 1 : -1;
      this.fadeSpeed = Math.random() * 0.003 + 0.001;
    };
    Particle.prototype.update = function () {
      this.x += this.speedX;
      this.y += this.speedY;
      this.opacity += this.fadeDir * this.fadeSpeed;
      if (this.opacity > 0.35) { this.fadeDir = -1; }
      if (this.opacity < 0.02) { this.fadeDir = 1; }
      if (this.x < -10 || this.x > window.innerWidth + 10 ||
          this.y < -10 || this.y > window.innerHeight + 10) {
        this.reset();
      }
    };
    Particle.prototype.draw = function (ctx) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(16, 185, 129,' + this.opacity + ')';
      ctx.fill();
    };

    for (var i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function loop() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (var i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw(ctx);
      }
      requestAnimationFrame(loop);
    }
    loop();
  }

  // --- Mobile Menu ---
  function initMobileMenu() {
    var hamburger = document.getElementById('hamburger-btn');
    var mobileMenu = document.getElementById('mobile-menu');
    var mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');

    if (!hamburger || !mobileMenu) return;

    function toggleMenu() {
      var isOpen = mobileMenu.classList.contains('open');

      if (isOpen) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      } else {
        mobileMenu.classList.add('open');
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        mobileMenu.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    }

    hamburger.addEventListener('click', toggleMenu);

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        toggleMenu();
      }
    });
  }

  // --- Smooth scroll for anchor links ---
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;

        var target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();
        var offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      });
    });
  }

  // --- Nav background on scroll ---
  function initNavScroll() {
    var nav = document.getElementById('main-nav');
    if (!nav) return;

    var scrolled = false;

    function checkScroll() {
      var shouldBeScrolled = window.scrollY > 80;
      if (shouldBeScrolled !== scrolled) {
        scrolled = shouldBeScrolled;
        if (scrolled) {
          nav.style.background = 'rgba(10,10,10,0.92)';
          nav.style.boxShadow = '0 8px 40px rgba(0,0,0,0.5)';
          nav.style.borderColor = 'rgba(16, 185, 129, 0.08)';
        } else {
          nav.style.background = 'rgba(10,10,10,0.7)';
          nav.style.boxShadow = '0 8px 32px rgba(0,0,0,0.4)';
          nav.style.borderColor = 'rgba(255,255,255,0.06)';
        }
      }
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          checkScroll();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    checkScroll();
  }

  // --- Contact Form Validation ---
  function initForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var nameInput = document.getElementById('contact-name');
    var emailInput = document.getElementById('contact-email');
    var messageInput = document.getElementById('contact-message');
    var submitBtn = document.getElementById('form-submit-btn');
    var successMsg = document.getElementById('form-success');

    function showError(input, errorId, message) {
      var errorEl = document.getElementById(errorId);
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('visible');
      }
      input.classList.add('is-invalid');
      input.classList.remove('is-valid');
    }

    function clearError(input, errorId) {
      var errorEl = document.getElementById(errorId);
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('visible');
      }
      input.classList.remove('is-invalid');
      if (input.value.trim() !== '') {
         input.classList.add('is-valid');
      }
    }

    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    [nameInput, emailInput, messageInput].forEach(function (input) {
      if (!input) return;
      input.addEventListener('focus', function () {
        var errorId = input.id.replace('contact-', '') + '-error';
        clearError(input, errorId);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      if (!nameInput.value.trim()) {
        showError(nameInput, 'name-error', 'Please enter your name');
        valid = false;
      } else {
        clearError(nameInput, 'name-error');
      }

      if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
        showError(emailInput, 'email-error', 'Please enter a valid email');
        valid = false;
      } else {
        clearError(emailInput, 'email-error');
      }

      if (!messageInput.value.trim()) {
        showError(messageInput, 'message-error', 'Please describe your project');
        valid = false;
      } else {
        clearError(messageInput, 'message-error');
      }

      if (!valid) return;

      var btnText = submitBtn.querySelector('.btn-text');
      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');

      setTimeout(function () {
        submitBtn.classList.remove('is-loading');
        submitBtn.style.display = 'none';
        
        form.reset();
        [nameInput, emailInput, messageInput].forEach(function(i) {
           if(i) { i.classList.remove('is-valid'); i.classList.remove('is-invalid'); }
        });
        
        successMsg.hidden = false;
        
        if (typeof plausible !== 'undefined') plausible('Contact Form Submitted');

        setTimeout(function () {
          submitBtn.style.display = '';
          submitBtn.disabled = false;
          successMsg.hidden = true;
        }, 5000);
      }, 1500);
    });
  }

  // --- Stagger reveal for service/process cards ---
  function initStaggeredCards() {
    var grids = document.querySelectorAll('.services-bento, .process-grid, .testimonials-grid');

    grids.forEach(function (grid) {
      var cards = grid.children;
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              Array.from(cards).forEach(function (card, i) {
                setTimeout(function () {
                  card.style.opacity = '1';
                  card.style.transform = 'translateY(0)';
                  card.style.filter = 'blur(0)';
                }, i * 150);
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      Array.from(cards).forEach(function (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(2rem)';
        card.style.filter = 'blur(6px)';
        card.style.transition = 'opacity 0.8s cubic-bezier(0.32,0.72,0,1), transform 0.8s cubic-bezier(0.32,0.72,0,1), filter 0.8s cubic-bezier(0.32,0.72,0,1)';
      });

      observer.observe(grid);
    });
  }

  // --- Code typing animation ---
  function initCodeTyping() {
    var codeBody = document.querySelector('.code-body code');
    if (!codeBody) return;

    var originalHTML = codeBody.innerHTML;
    codeBody.innerHTML = '';
    codeBody.style.minHeight = '180px';

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            typeCode(codeBody, originalHTML);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(codeBody);
  }

  function typeCode(element, html) {
    var i = 0;
    var speed = 12;
    var insideTag = false;
    var buffer = '';

    function step() {
      if (i >= html.length) {
        element.innerHTML = html;
        return;
      }

      var char = html[i];

      if (char === '<') {
        insideTag = true;
      }
      if (insideTag) {
        buffer += char;
        if (char === '>') {
          insideTag = false;
          element.innerHTML += buffer;
          buffer = '';
        }
        i++;
        step();
        return;
      }

      element.innerHTML += char;
      i++;
      setTimeout(step, speed);
    }

    setTimeout(step, 600);
  }

  // --- Counter animation for stats ---
  function initCounters() {
    var statNums = document.querySelectorAll('.stat-num');
    if (!statNums.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var text = el.textContent.trim();
            var suffix = text.replace(/[\d.]/g, '');
            var target = parseFloat(text);
            if (isNaN(target)) return;
            animateCounter(el, 0, target, suffix, 1500);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNums.forEach(function (num) { observer.observe(num); });
  }

  function animateCounter(el, start, end, suffix, duration) {
    var startTime = null;
    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 4);
      var current = Math.round(start + (end - start) * eased);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // --- Magnetic Project Preview ---
  function initProjectPreview() {
    var projectList = document.querySelector('.projects-list');
    var projectItems = document.querySelectorAll('.project-item');
    if (!projectList || window.innerWidth < 768) return;

    var currentImage = null;
    var mouseX = 0;
    var mouseY = 0;
    var previewX = 0;
    var previewY = 0;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    projectItems.forEach(function (item) {
      var img = item.querySelector('.project-image');
      if (!img) return;

      item.addEventListener('mouseenter', function () {
        currentImage = img;
      });

      item.addEventListener('mouseleave', function () {
        currentImage = null;
      });
    });

    function animate() {
      if (currentImage) {
        // Smooth follow with spring simulation
        previewX += (mouseX - previewX) * 0.12;
        previewY += (mouseY - previewY) * 0.12;
        currentImage.style.left = previewX + 'px';
        currentImage.style.top = previewY + 'px';
      } else {
        // Reset preview pos to mouse to avoid jump when entering next item
        previewX = mouseX;
        previewY = mouseY;
      }
      requestAnimationFrame(animate);
    }
    animate();
  }



  // --- Tilt effect on hero card ---

  // --- Tilt effect on hero card ---
  function initHeroTilt() {
    var card = document.querySelector('.hero-card-shell');
    if (!card || window.innerWidth < 768) return;

    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = 'rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg)';
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = 'rotateY(0deg) rotateX(0deg)';
      card.style.transition = 'transform 0.6s cubic-bezier(0.32,0.72,0,1)';
    });
  }

  // --- Theme Toggle ---
  function initThemeToggle() {
    var toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;
    
    var currentTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    toggleBtn.addEventListener('click', function() {
      var current = document.documentElement.getAttribute('data-theme');
      var nextTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('theme', nextTheme);
    });
  }

  // --- ROI Calculator ---
  function initRoiCalculator() {
    var slider = document.getElementById('traffic-slider');
    var trafficDisplay = document.getElementById('traffic-display');
    var leadsDisplay = document.getElementById('leads-display');
    var revenueDisplay = document.getElementById('revenue-display');
    if (!slider) return;

    slider.addEventListener('input', function() {
      var traffic = parseInt(this.value, 10);
      trafficDisplay.textContent = traffic.toLocaleString();
      
      var extraLeads = Math.round(traffic * 0.0084);
      leadsDisplay.textContent = '+' + extraLeads.toLocaleString();
      
      var arr = extraLeads * 12 * 243; 
      revenueDisplay.textContent = '€' + arr.toLocaleString();
    });
    
    slider.addEventListener('change', function() {
      if (typeof plausible !== 'undefined') plausible('Used ROI Calculator', { props: { traffic: this.value } });
    });
  }

  // --- Tech Matrix ---
  function initTechMatrix() {
    var cards = document.querySelectorAll('.tech-card');
    var title = document.querySelector('.ts-title');
    var desc = document.getElementById('tech-desc');
    if (!cards.length || !title || !desc) return;

    var contentMap = {
      react: { t: 'Building fast, interactive UIs.', d: 'We use React and Next.js to provide seamless, app-like experiences that load instantly and perform at the highest level.' },
      ts: { t: 'Bulletproof code with TypeScript.', d: 'Every project is strictly typed, eliminating entire classes of bugs before they ever reach production, ensuring long-term maintainability.' },
      db: { t: 'Robust, scalable data layers.', d: 'We build upon PostgreSQL and modern ORMs to structure your business logic securely, handling everything from simple CRUDS to complex analytics.' },
      cloud: { t: 'Deployed for global speed.', d: 'Our stack relies on Vercel and AWS for edge-caching, auto-scaling, and guaranteed 99.99% uptime with zero maintenance required from your end.' },
      anim: { t: 'Motion that drives engagement.', d: 'We don\'t just make things move; we use hardware-accelerated animations and WebGL to guide users and create a memorable, premium feeling.' }
    };
    var resetTitle = title.textContent;
    var resetDesc = desc.textContent;

    cards.forEach(function(card) {
      card.addEventListener('mouseenter', function() {
        var key = this.getAttribute('data-tech');
        if (contentMap[key]) {
          title.textContent = contentMap[key].t;
          desc.textContent = contentMap[key].d;
        }
      });
      card.addEventListener('mouseleave', function() {
        title.textContent = resetTitle;
        desc.textContent = resetDesc;
      });
    });
  }

  // --- Modals & Drawers ---
  function initModalsDrawers() {
    var body = document.body;
    
    // Booking Modal
    var bookingOverlay = document.getElementById('booking-modal');
    var bookingTriggers = document.querySelectorAll('[aria-haspopup="dialog"]:not(.trigger-drawer)');
    var bookingClose = document.querySelector('.bm-close');
    var bookingBackdrop = document.querySelector('.bm-backdrop');

    function openBooking(e) { e.preventDefault(); bookingOverlay.classList.add('open'); body.style.overflow = 'hidden'; }
    function closeBooking() { bookingOverlay.classList.remove('open'); body.style.overflow = ''; }

    bookingTriggers.forEach(function(btn) { btn.addEventListener('click', openBooking); });
    if (bookingClose) bookingClose.addEventListener('click', closeBooking);
    if (bookingBackdrop) bookingBackdrop.addEventListener('click', closeBooking);

    // Case Study Drawer
    var drawerOverlay = document.getElementById('case-drawer');
    var drawerTriggers = document.querySelectorAll('.trigger-drawer');
    var drawerClose = document.querySelector('.drawer-close');
    var drawerBackdrop = document.querySelector('.drawer-backdrop');
    
    var dTitle = document.getElementById('drawer-title');
    var dClient = document.getElementById('drawer-client');
    var dTimeline = document.getElementById('drawer-timeline');
    var dServices = document.getElementById('drawer-services');
    var dChallenge = document.getElementById('drawer-challenge');
    var dSolution = document.getElementById('drawer-solution');
    var dR1Val = document.getElementById('drawer-r1-val');
    var dR1Label = document.getElementById('drawer-r1-label');
    var dR2Val = document.getElementById('drawer-r2-val');
    var dR2Label = document.getElementById('drawer-r2-label');

    var mockCaseData = {
      arkiv: {
        t: 'Arkiv Legal Platform', c: 'Arkiv Legal (Sweden)', ti: '11 Weeks', s: 'Fullstack Platform, UX/UI',
        ch: 'Arkiv Legal was relying on fragmented tools to manage thousands of confidential documents. Finding the right file took an average of 12 minutes, and there was no central collaboration state.',
        sol: 'We planned, designed, and shipped a highly secure Next.js document portal backed by AWS. It features instant semantic search, real-time collaboration locks, and a role-based permission system.',
        r1v: '-60%', r1l: 'Document processing time', r2v: '100%', r2l: 'Adoption rate'
      },
      meridian: {
        t: 'Meridian Labs Corporate Site', c: 'Meridian Labs (US)', ti: '6 Weeks', s: 'Web Design, Frontend, Motion',
        ch: 'As a burgeoning biotech company, Meridian Labs had world-class science but an outdated web presence that failed to convey trust to investors and potential enterprise partners.',
        sol: 'We crafted an ultra-fast, visually striking website utilizing subtle WebGL elements to explain their proprietary scientific processes. The new site was optimized meticulously for SEO and speed.',
        r1v: '+31%', r1l: 'Increase in qualified leads', r2v: '99/100', r2l: 'Google Speed Score'
      },
      skift: {
        t: 'Skift Scheduling Tool', c: 'Skift AB', ti: '14 Weeks', s: 'PWA, Backend Architecture',
        ch: 'Managing shift workers across 14 hospitality venues using spreadsheets led to massive confusion, missed shifts, and exhausted venue managers.',
        sol: 'We built Skift as an intuitive, mobile-first web application. It features automated shift bidding, real-time absence reporting, and an elegant manager dashboard for overlooking dozens of venues.',
        r1v: '800+', r1l: 'Daily active users', r2v: '0', r2l: 'Unplanned downtime'
      }
    };

    var trapFocus = function(element) {
      if (!element) return;
      var focusableEls = element.querySelectorAll('a[href]:not([disabled]), button:not([disabled]), textarea:not([disabled]), input[type="text"]:not([disabled]), input[type="radio"]:not([disabled]), input[type="checkbox"]:not([disabled]), select:not([disabled])');
      if(!focusableEls.length) return;
      var firstFocusableEl = focusableEls[0];  
      var lastFocusableEl = focusableEls[focusableEls.length - 1];

      element.addEventListener('keydown', function(e) {
        var isTabPressed = (e.key === 'Tab' || e.keyCode === 9);
        if (!isTabPressed) { return; }

        if (e.shiftKey) { /* shift + tab */
          if (document.activeElement === firstFocusableEl) {
            lastFocusableEl.focus();
            e.preventDefault();
          }
        } else { /* tab */
          if (document.activeElement === lastFocusableEl) {
            firstFocusableEl.focus();
            e.preventDefault();
          }
        }
      });
    };

    if (bookingOverlay) trapFocus(bookingOverlay);
    if (drawerOverlay) trapFocus(drawerOverlay);

    // Escape Key logic for both
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        if (bookingOverlay && bookingOverlay.classList.contains('open')) closeBooking();
        if (drawerOverlay && drawerOverlay.classList.contains('open')) closeDrawer();
      }
    });

    function openBooking(e) { 
       e.preventDefault(); 
       bookingOverlay.classList.add('open'); 
       body.style.overflow = 'hidden'; 
       if (typeof plausible !== 'undefined') plausible('Opened Booking Modal');
       setTimeout(function() {
          var firstEl = bookingOverlay.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
          if (firstEl) firstEl.focus();
       }, 50);
    }
    function closeBooking() { bookingOverlay.classList.remove('open'); body.style.overflow = ''; }

    function openDrawer(e) {
      e.preventDefault();
      var key = this.getAttribute('data-case');
      if (mockCaseData[key]) {
        var data = mockCaseData[key];
        dTitle.textContent = data.t;
        dClient.textContent = data.c;
        dTimeline.textContent = data.ti;
        dServices.textContent = data.s;
        dChallenge.textContent = data.ch;
        dSolution.textContent = data.sol;
        dR1Val.textContent = data.r1v;
        dR1Label.textContent = data.r1l;
        dR2Val.textContent = data.r2v;
        dR2Label.textContent = data.r2l;
      }
      if (drawerOverlay) {
        drawerOverlay.classList.add('open');
        body.style.overflow = 'hidden';
        if (typeof plausible !== 'undefined') plausible('Opened Case Drawer', { props: { case: key } });
        setTimeout(function() {
          var firstEl = drawerOverlay.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
          if (firstEl) firstEl.focus();
        }, 50);
      }
    }

    function closeDrawer() { if (drawerOverlay) { drawerOverlay.classList.remove('open'); body.style.overflow = ''; } }

    drawerTriggers.forEach(function(btn) { btn.addEventListener('click', openDrawer); });
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  }

  // --- Scroll Scrubbing ---
  function initScrollScrub() {
    var images = document.querySelectorAll('.project-img-content');
    if (!images.length) return;
    window.addEventListener('scroll', function() {
       var scrollY = window.scrollY;
       images.forEach(function(img) {
          var parent = img.closest('.project-item');
          if(!parent) return;
          var rect = parent.getBoundingClientRect();
          var progress = 1 - (rect.top / window.innerHeight); 
          if (progress < 0) progress = 0;
          if (progress > 1.5) progress = 1.5;
          var translatePct = -(progress * 13);
          img.style.transform = 'translateY(' + translatePct + '%)';
       });
    }, {passive: true});
  }

  // --- Pricing Estimator ---
  function initPricingEstimator() {
    var wizard = document.getElementById('pe-wizard');
    if(!wizard) return;
    
    var steps = wizard.querySelectorAll('.pe-step');
    var bar = document.getElementById('pe-bar');
    var result = document.getElementById('pe-result');
    var totalVal = document.getElementById('pe-total-val');
    var resetBtn = document.getElementById('pe-reset');
    
    var basePrice = 0;
    
    wizard.addEventListener('click', function(e) {
      var btn = e.target.closest('.pe-option');
      if(!btn || !wizard.contains(btn)) return;
      
      var val = parseFloat(btn.getAttribute('data-val'));
      var stepContainer = btn.closest('.pe-step');
      var stepIndex = parseInt(stepContainer.getAttribute('data-step')) - 1;
      
      var siblings = stepContainer.querySelectorAll('.pe-option');
      siblings.forEach(function(s) { s.classList.remove('selected'); });
      btn.classList.add('selected');
      
      if(stepIndex === 0) {
        basePrice = val;
        nextStep(0);
      } else if(stepIndex === 1) {
        basePrice += val; 
        nextStep(1);
      } else if(stepIndex === 2) {
        basePrice *= val; 
        showResult();
      }
    });
    
    function nextStep(idx) {
      steps[idx].classList.remove('active');
      if (steps[idx+1]) {
        steps[idx+1].classList.add('active');
        bar.style.width = ((idx+2) * 33) + '%';
      }
    }
    
    function showResult() {
      steps[2].classList.remove('active');
      result.classList.remove('hidden');
      bar.style.width = '100%';
      var low = Math.round(basePrice * 0.9);
      var high = Math.round(basePrice * 1.2);
      totalVal.textContent = '€' + low.toLocaleString() + ' - €' + high.toLocaleString();
    }
    
    if(resetBtn) {
      resetBtn.addEventListener('click', function() {
        result.classList.add('hidden');
        steps[0].classList.add('active');
        steps[1].classList.remove('active');
        steps[2].classList.remove('active');
        wizard.querySelectorAll('.pe-option').forEach(function(o){ o.classList.remove('selected'); });
        bar.style.width = '33%';
      });
    }
  }

  // --- Feature 8: Client Auth ---
  function initClientAuth() {
    var authBtn = document.getElementById('nav-login-btn');
    var overlay = document.getElementById('auth-modal');
    var close = document.querySelector('.auth-close');
    var backdrop = document.querySelector('.auth-backdrop');
    if(!authBtn || !overlay) return;

    function openAuth(e) {
      if(e) e.preventDefault();
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      setTimeout(function() {
        var first = overlay.querySelector('input');
        if(first) first.focus();
      }, 50);
    }
    function closeAuth() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    authBtn.addEventListener('click', openAuth);
    if(close) close.addEventListener('click', closeAuth);
    if(backdrop) backdrop.addEventListener('click', closeAuth);

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeAuth();
    });
  }

  // --- Feature 5: Bento Expansion ---
  function initBentoExpansion() {
    var triggers = document.querySelectorAll('.bento-trigger');
    var overlay = document.getElementById('bento-overlay');
    var close = document.querySelector('.bento-close');
    var largeTitle = document.getElementById('bento-large-title');
    var largeDesc = document.getElementById('bento-large-desc');
    var largeIcon = document.getElementById('bento-large-icon');
    if(!triggers.length || !overlay) return;

    var dict = {
      'react': { t: 'React/Next.js Ecosystem', d: 'We construct hyper-scalable component architectures using Server-Side Rendering (SSR) and edge-caching.' },
      'ts': { t: 'TypeScript Integrity', d: 'Providing strict end-to-end typed safety, ensuring robust data flow without runtime bugs.' },
      'db': { t: 'Postgres & Prisma', d: 'Distributed relational data that gracefully scales up, handling complex aggregates securely.' },
      'cloud': { t: 'AWS / Edge Infrastructure', d: 'Global edge networks that host your static assets mere inches away from your end users.' },
      'anim': { t: 'WebGL Studio', d: 'Premium 60fps hardware-accelerated algorithms that gently guide users without overwhelming the GPU.' }
    };

    function expand(e) {
       var tech = this.getAttribute('data-tech');
       var data = dict[tech];
       if(data) {
         largeTitle.textContent = data.t;
         largeDesc.textContent = data.d;
         var iconColor = this.querySelector('.tech-icon').style.color || 'var(--accent)';
         largeIcon.textContent = this.querySelector('.tech-icon').textContent;
         largeIcon.style.color = iconColor;
         overlay.classList.add('open');
       }
    }
    
    triggers.forEach(function(t) { 
      t.addEventListener('click', expand);
      t.addEventListener('keydown', function(e) { if(e.key === 'Enter') expand.call(this, e); });
    });
    
    if(close) close.addEventListener('click', function() { overlay.classList.remove('open'); });
  }

  // --- Feature 9: 3D Arch Scroll ---
  function initArch3D() {
    var container = document.querySelector('.arch-matrix');
    var layers = document.querySelectorAll('.arch-cube');
    if(!container || !layers.length) return;

    window.addEventListener('scroll', function() {
       var rect = container.getBoundingClientRect();
       if(rect.top < window.innerHeight && rect.bottom > 0) {
         var scrollPercent = 1 - (rect.bottom / (window.innerHeight + rect.height));
         layers.forEach(function(l) {
            var lvl = parseInt(l.getAttribute('data-level'));
            var translateDistance = (scrollPercent * 150 * lvl) - 80; 
            if(translateDistance < 0) translateDistance = 0;
            l.style.transform = 'translateZ(' + translateDistance + 'px)';
         });
       }
    }, { passive: true });
  }

  // --- Feature 10: Read Progress ---
  function initReadProgress() {
    var bar = document.getElementById('read-progress');
    if(!bar) return;

    window.addEventListener('scroll', function() {
      var winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      var scrolled = (winScroll / height) * 100;
      bar.style.width = scrolled + "%";
    }, {passive:true});
  }

  // --- Initialize everything on DOM ready ---
  function init() {
    initThemeToggle();
    initRoiCalculator();
    initTechMatrix();
    initModalsDrawers();
    initScrollScrub();
    initPricingEstimator();
    initReveal();
    initParticles();
    initMobileMenu();
    initSmoothScroll();
    initNavScroll();
    initForm();
    initStaggeredCards();
    initCodeTyping();
    initHeroTilt();
    initProjectPreview();
    
    // New Feature Init
    initClientAuth();
    initBentoExpansion();
    initArch3D();
    initReadProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
