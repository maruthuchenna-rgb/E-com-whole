/* 
 * STACKLY WHOLESALE E-COMMERCE PLATFORM - MAIN UI JS
 */

function toggleMobileNav() {
  const drawer = document.getElementById('mobile-nav-drawer');
  const overlay = document.getElementById('mobile-drawer-overlay');
  
  if (drawer && overlay) {
    const isOpen = drawer.classList.toggle('open');
    overlay.classList.toggle('active');
    
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }
}

function toggleCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (drawer) {
    drawer.classList.toggle('active');
  }
}

// Global Name Input Validator: Allows only letters, spaces, hyphens, and apostrophes (blocks numbers 0-9)
function initNameInputValidation() {
  document.addEventListener('keydown', function(e) {
    const target = e.target;
    if (target && target.tagName === 'INPUT') {
      if (isPersonNameInput(target) && /[0-9]/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
      }
    }
  });

  document.addEventListener('input', function(e) {
    const target = e.target;
    if (target && target.tagName === 'INPUT') {
      if (isPersonNameInput(target)) {
        const cleaned = target.value.replace(/[^a-zA-Z\s'-]/g, '');
        if (target.value !== cleaned) {
          target.value = cleaned;
        }
      }
    }
  });
}

function isPersonNameInput(input) {
  const id = (input.id || '').toLowerCase();
  const nameAttr = (input.name || '').toLowerCase();
  const placeholder = (input.placeholder || '').toLowerCase();
  const labelText = input.labels && input.labels[0] ? input.labels[0].textContent.toLowerCase() : '';
  
  return (
    id.includes('fullname') ||
    id.includes('name') || 
    nameAttr.includes('name') || 
    input.classList.contains('name-only') ||
    placeholder.includes('john') ||
    placeholder.includes('alexander') ||
    labelText.includes('full name') ||
    labelText.includes('first name') ||
    labelText.includes('last name') ||
    labelText.includes('your name')
  ) && !id.includes('company') && !id.includes('file') && !id.includes('username') && !nameAttr.includes('company');
}

// Global Phone Input Validator: Allows ONLY numbers and phone symbols (+, -, (, ), space), DISALLOWS all letters (a-z, A-Z)
function initPhoneInputValidation() {
  document.addEventListener('keydown', function(e) {
    const target = e.target;
    if (target && target.tagName === 'INPUT') {
      if (isPhoneInput(target) && /^[a-zA-Z]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
      }
    }
  });

  document.addEventListener('input', function(e) {
    const target = e.target;
    if (target && target.tagName === 'INPUT') {
      if (isPhoneInput(target)) {
        const cleaned = target.value.replace(/[a-zA-Z]/g, '');
        if (target.value !== cleaned) {
          target.value = cleaned;
        }
      }
    }
  });
}

function isPhoneInput(input) {
  const type = (input.type || '').toLowerCase();
  const id = (input.id || '').toLowerCase();
  const nameAttr = (input.name || '').toLowerCase();
  const placeholder = (input.placeholder || '').toLowerCase();
  const labelText = input.labels && input.labels[0] ? input.labels[0].textContent.toLowerCase() : '';

  return (
    type === 'tel' ||
    id.includes('phone') ||
    id.includes('tel') ||
    id.includes('mobile') ||
    nameAttr.includes('phone') ||
    nameAttr.includes('tel') ||
    labelText.includes('phone') ||
    labelText.includes('mobile') ||
    placeholder.includes('555') ||
    input.classList.contains('phone-only')
  );
}

function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-bg-carousel .hero-slide');
  if (!slides || slides.length === 0) return;
  let currentSlide = 0;
  
  setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }, 4500);
}

function initScrollToTop() {
  let scrollBtn = document.getElementById('scroll-to-top');
  if (!scrollBtn) {
    scrollBtn = document.createElement('button');
    scrollBtn.id = 'scroll-to-top';
    scrollBtn.className = 'scroll-to-top-btn';
    scrollBtn.setAttribute('aria-label', 'Scroll to Top');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(scrollBtn);
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

function setSimTier(qty, btnEl) {
  const qtyRangeEl = document.getElementById('sim-qty-range');
  if (qtyRangeEl) {
    qtyRangeEl.value = qty;
    calculateSimulatorMargin();
  }
  document.querySelectorAll('.tier-preset-btn').forEach(btn => btn.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
}

function calculateSimulatorMargin() {
  const unitPriceEl = document.getElementById('sim-unit-price');
  const retailPriceEl = document.getElementById('sim-retail-price');
  const qtyRangeEl = document.getElementById('sim-qty-range');
  const qtyValEl = document.getElementById('sim-qty-val');
  const totalCostEl = document.getElementById('sim-total-cost');
  const totalRevEl = document.getElementById('sim-total-rev');
  const totalProfitEl = document.getElementById('sim-total-profit');
  const marginMeterEl = document.getElementById('sim-margin-meter');

  if (!unitPriceEl || !retailPriceEl || !qtyRangeEl) return;

  const unitPrice = parseFloat(unitPriceEl.value) || 0;
  const retailPrice = parseFloat(retailPriceEl.value) || 0;
  const qty = parseInt(qtyRangeEl.value) || 500;

  if (qtyValEl) qtyValEl.textContent = qty.toLocaleString() + ' Units';

  const totalCost = unitPrice * qty;
  const totalRev = retailPrice * qty;
  const totalProfit = totalRev - totalCost;
  const marginPct = totalRev > 0 ? Math.max(0, Math.min(100, ((totalProfit / totalRev) * 100))).toFixed(1) : 0;

  if (totalCostEl) {
    totalCostEl.textContent = '$' + totalCost.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0});
    triggerValuePop(totalCostEl);
  }
  if (totalRevEl) {
    totalRevEl.textContent = '$' + totalRev.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0});
    triggerValuePop(totalRevEl);
  }
  if (totalProfitEl) {
    totalProfitEl.textContent = '$' + totalProfit.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0}) + ' (' + marginPct + '%)';
    triggerValuePop(totalProfitEl);
  }
  if (marginMeterEl) {
    marginMeterEl.style.width = marginPct + '%';
  }

  // Update preset active button state if matching
  document.querySelectorAll('.tier-preset-btn').forEach(btn => {
    const tierQty = parseInt(btn.getAttribute('data-tier')) || 0;
    if (tierQty === qty) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function triggerValuePop(el) {
  el.classList.remove('value-pop');
  void el.offsetWidth; // trigger reflow
  el.classList.add('value-pop');
}

function initNewsletterValidation() {
  const newsletterBoxes = document.querySelectorAll('.newsletter-box');
  
  newsletterBoxes.forEach(box => {
    const input = box.querySelector('.newsletter-input');
    const btn = box.querySelector('.newsletter-btn');
    if (!input || !btn) return;

    let msgEl = box.nextElementSibling;
    if (!msgEl || !msgEl.classList.contains('newsletter-msg')) {
      msgEl = document.createElement('div');
      msgEl.className = 'newsletter-msg';
      msgEl.style.display = 'none';
      box.parentNode.insertBefore(msgEl, box.nextSibling);
    }

    function validateAndSubmit() {
      const email = input.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        box.classList.add('is-invalid');
        msgEl.className = 'newsletter-msg error-msg';
        msgEl.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please enter your email address.';
        msgEl.style.display = 'flex';
        input.focus();
        return;
      }

      if (!emailRegex.test(email)) {
        box.classList.add('is-invalid');
        msgEl.className = 'newsletter-msg error-msg';
        msgEl.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please enter a valid email address.';
        msgEl.style.display = 'flex';
        input.focus();
        return;
      }

      box.classList.remove('is-invalid');
      msgEl.className = 'newsletter-msg success-msg';
      msgEl.innerHTML = '<i class="fas fa-check-circle"></i> Thank you for subscribing!';
      msgEl.style.display = 'flex';
      input.value = '';
    }

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      validateAndSubmit();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        validateAndSubmit();
      }
    });

    input.addEventListener('input', () => {
      box.classList.remove('is-invalid');
      if (msgEl.classList.contains('error-msg')) {
        msgEl.style.display = 'none';
      }
    });
  });

  // Blog Hub Newsletter Form Validation (if present)
  const hubBtn = document.getElementById('hub-newsletter-btn');
  const hubEmailInput = document.getElementById('hub-news-email');
  const hubMsgEl = document.getElementById('hub-newsletter-msg');

  if (hubBtn && hubEmailInput) {
    function validateHubForm() {
      const email = hubEmailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email) {
        hubEmailInput.classList.add('is-invalid');
        if (hubMsgEl) {
          hubMsgEl.className = 'newsletter-msg error-msg';
          hubMsgEl.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please enter your business email address.';
          hubMsgEl.style.display = 'flex';
        }
        hubEmailInput.focus();
        return;
      }

      if (!emailRegex.test(email)) {
        hubEmailInput.classList.add('is-invalid');
        if (hubMsgEl) {
          hubMsgEl.className = 'newsletter-msg error-msg';
          hubMsgEl.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please enter a valid email address.';
          hubMsgEl.style.display = 'flex';
        }
        hubEmailInput.focus();
        return;
      }

      hubEmailInput.classList.remove('is-invalid');
      if (hubMsgEl) {
        hubMsgEl.className = 'newsletter-msg success-msg';
        hubMsgEl.innerHTML = '<i class="fas fa-check-circle"></i> Thank you for subscribing to Wholesale Intel!';
        hubMsgEl.style.display = 'flex';
      }
      hubEmailInput.value = '';
    }

    hubBtn.addEventListener('click', (e) => {
      e.preventDefault();
      validateHubForm();
    });

    hubEmailInput.addEventListener('input', () => {
      hubEmailInput.classList.remove('is-invalid');
      if (hubMsgEl && hubMsgEl.classList.contains('error-msg')) {
        hubMsgEl.style.display = 'none';
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Mobile drawer trigger listener
  const mobBtn = document.getElementById('mobile-menu-trigger');
  const overlay = document.getElementById('mobile-drawer-overlay');

  if (mobBtn) mobBtn.addEventListener('click', toggleMobileNav);
  if (overlay) overlay.addEventListener('click', toggleMobileNav);

  initNameInputValidation();
  initPhoneInputValidation();
  initHeroSlider();
  initScrollToTop();
  calculateSimulatorMargin();
  initNewsletterValidation();
});
