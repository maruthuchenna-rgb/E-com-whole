/* 
 * STACKLY WHOLESALE E-COMMERCE PLATFORM - AUTHENTICATION & ROLE MANAGEMENT
 */

// Global Authentication & Role State
const authState = {
  get currentUser() {
    try {
      const stored = localStorage.getItem('stackly_user');
      return stored ? JSON.parse(stored) : null;
    } catch(e) {
      return null;
    }
  },
  setUser(user) {
    localStorage.setItem('stackly_user', JSON.stringify(user));
  },
  logout() {
    localStorage.removeItem('stackly_user');
    window.location.href = 'login.html';
  }
};

let selectedAuthRole = 'CUSTOMER';

function selectRole(role) {
  selectedAuthRole = role;
  window.selectedAuthRole = role;
  const sellerCard = document.getElementById('role-card-seller');
  const customerCard = document.getElementById('role-card-customer');

  if (role === 'SELLER') {
    sellerCard?.classList.add('active');
    customerCard?.classList.remove('active');
  } else {
    customerCard?.classList.add('active');
    sellerCard?.classList.remove('active');
  }
}

function handleLoginSubmit(event) {
  event.preventDefault();
  const currentRole = window.selectedAuthRole || selectedAuthRole || 'CUSTOMER';
  const emailInput = document.getElementById('login-email');
  const email = emailInput ? emailInput.value : 'user@domain.com';
  const nameFromEmail = email.split('@')[0] || 'Wholesale User';
  const formattedName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);

  const mockUser = {
    email: email,
    name: currentRole === 'SELLER' ? 'TechNova Wholesale' : formattedName,
    role: currentRole,
    company: currentRole === 'SELLER' ? 'TechNova Enterprise Ltd' : 'Meridian Global Corp'
  };

  authState.setUser(mockUser);

  // Role-based redirect
  if (currentRole === 'SELLER') {
    window.location.href = 'seller-dashboard.html';
  } else {
    window.location.href = 'customer-dashboard.html';
  }
}

function handleSignupSubmit(event) {
  event.preventDefault();
  const currentRole = window.selectedAuthRole || selectedAuthRole || 'CUSTOMER';
  const fullNameEl = document.getElementById('signup-fullname');
  const companyEl = document.getElementById('signup-company');
  const emailEl = document.getElementById('signup-email');

  const fullName = fullNameEl ? fullNameEl.value : 'Wholesale Member';
  const company = companyEl ? companyEl.value : 'Enterprise Hub';
  const email = emailEl ? emailEl.value : 'user@domain.com';

  const mockUser = {
    email: email,
    name: fullName,
    role: currentRole,
    company: company
  };

  authState.setUser(mockUser);

  if (currentRole === 'SELLER') {
    window.location.href = 'seller-dashboard.html';
  } else {
    window.location.href = 'customer-dashboard.html';
  }
}

function checkProtectedDashboard(requiredRole) {
  let user = authState.currentUser;
  
  // If no user set, initialize appropriate default demo user based on the requested page
  if (!user) {
    if (requiredRole === 'SELLER') {
      user = {
        name: 'TechNova Wholesale',
        email: 'sales@technova.com',
        role: 'SELLER',
        company: 'TechNova Enterprise Ltd'
      };
    } else {
      user = {
        name: 'Alexander Wright',
        email: 'alex.wright@meridian.com',
        role: 'CUSTOMER',
        company: 'Meridian Procurement Corp'
      };
    }
    authState.setUser(user);
  } else if (requiredRole && user.role !== requiredRole) {
    // Synchronize role with target dashboard when navigating directly or using role switchers
    user.role = requiredRole;
    if (requiredRole === 'SELLER') {
      user.name = (user.name && user.name !== 'Alexander Wright') ? user.name : 'TechNova Wholesale';
      user.company = (user.company && user.company !== 'Meridian Procurement Corp') ? user.company : 'TechNova Enterprise Ltd';
      user.email = (user.email && user.email !== 'alex.wright@meridian.com') ? user.email : 'sales@technova.com';
    } else {
      user.name = (user.name && user.name !== 'TechNova Wholesale') ? user.name : 'Alexander Wright';
      user.company = (user.company && user.company !== 'TechNova Enterprise Ltd') ? user.company : 'Meridian Procurement Corp';
      user.email = (user.email && user.email !== 'sales@technova.com') ? user.email : 'alex.wright@meridian.com';
    }
    authState.setUser(user);
  }
}

function updateNavAuthDisplay() {
  const user = authState.currentUser;
  const authBtns = document.getElementById('nav-auth-container');

  if (!authBtns) return;

  if (user) {
    const dashboardLink = user.role === 'SELLER' ? 'seller-dashboard.html' : 'customer-dashboard.html';
    const roleBadgeColor = user.role === 'SELLER' ? '#E8752A' : '#20c997';
    const roleTitle = user.role === 'SELLER' ? 'Seller Portal' : 'Buyer Portal';
    authBtns.innerHTML = `
      <div class="d-flex align-items-center gap-2">
        <a href="${dashboardLink}" class="d-flex align-items-center gap-2 text-white text-decoration-none bg-dark px-3 py-1 rounded-pill border border-secondary" style="font-size:0.85rem;">
          <div class="nav-avatar" style="width:26px;height:26px;font-size:0.75rem;background:${roleBadgeColor}">${user.name.charAt(0).toUpperCase()}</div>
          <span class="fw-bold">${user.name}</span>
          <span class="badge rounded-pill" style="background:${roleBadgeColor};font-size:0.65rem;">${roleTitle}</span>
        </a>
        <button class="btn btn-sm btn-outline-light" onclick="authState.logout()" title="Logout"><i class="fas fa-sign-out-alt"></i></button>
      </div>
    `;
  }
}

// Name Input Validation: Allows only letters, spaces, hyphens, and apostrophes (blocks numbers 0-9)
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

// Phone Input Validation: Allows ONLY numbers and phone symbols (+, -, (, ), space), DISALLOWS all letters (a-z, A-Z)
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

function toggleDashboardSidebar() {
  const sidebar = document.getElementById('dashboard-sidebar');
  const overlay = document.getElementById('dashboard-sidebar-overlay');
  if (sidebar && overlay) {
    const isActive = sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = isActive ? 'hidden' : '';
  }
}

function closeDashboardSidebar() {
  const sidebar = document.getElementById('dashboard-sidebar');
  const overlay = document.getElementById('dashboard-sidebar-overlay');
  if (sidebar && overlay) {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateNavAuthDisplay();
  initNameInputValidation();
  initPhoneInputValidation();
});

