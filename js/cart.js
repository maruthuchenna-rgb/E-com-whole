/* 
 * STACKLY WHOLESALE E-COMMERCE PLATFORM - CART & WISHLIST STATE MANAGER
 */

let cartState = JSON.parse(localStorage.getItem('stackly_cart')) || [
  { id: 'prod-001', quantity: 20 },
  { id: 'prod-003', quantity: 50 }
];

let wishlistState = JSON.parse(localStorage.getItem('stackly_wishlist')) || ['prod-002', 'prod-005'];

function updateHeaderCounters() {
  const cartBadge = document.getElementById('header-cart-count');
  const wishBadge = document.getElementById('header-wishlist-count');
  
  if (cartBadge) {
    const totalItems = cartState.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
  }
  
  if (wishBadge) {
    wishBadge.textContent = wishlistState.length;
  }
}

function addToCart(productId, qty = null) {
  const prod = productsData.find(p => p.id === productId);
  if (!prod) return;

  const minQty = qty || prod.moq;
  const existing = cartState.find(item => item.id === productId);

  if (existing) {
    existing.quantity += minQty;
  } else {
    cartState.push({ id: productId, quantity: minQty });
  }

  localStorage.setItem('stackly_cart', JSON.stringify(cartState));
  updateHeaderCounters();
  renderCartDrawer();
  
  // Show toast notification
  alert(`Added ${minQty} units of "${prod.name}" to wholesale cart!`);
}

function toggleWishlist(productId) {
  const index = wishlistState.indexOf(productId);
  if (index > -1) {
    wishlistState.splice(index, 1);
    alert('Removed from Wishlist');
  } else {
    wishlistState.push(productId);
    alert('Saved to Wishlist!');
  }
  localStorage.setItem('stackly_wishlist', JSON.stringify(wishlistState));
  updateHeaderCounters();
}

function renderCartDrawer() {
  const drawerBody = document.getElementById('cart-drawer-items');
  const drawerTotal = document.getElementById('cart-drawer-total');
  if (!drawerBody) return;

  if (cartState.length === 0) {
    drawerBody.innerHTML = '<p class="text-center text-muted py-5">Your wholesale cart is empty.</p>';
    if (drawerTotal) drawerTotal.textContent = '$0.00';
    return;
  }

  let grandTotal = 0;
  let html = '';

  cartState.forEach(item => {
    const prod = productsData.find(p => p.id === item.id);
    if (prod) {
      const subtotal = prod.price * item.quantity;
      grandTotal += subtotal;
      html += `
        <div class="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
          <img src="${prod.image}" width="60" height="60" class="rounded object-fit-cover" alt="${prod.name}">
          <div class="flex-grow-1">
            <h6 class="mb-1 text-truncate" style="max-width: 180px;">${prod.name}</h6>
            <div class="small text-muted">$${prod.price.toFixed(2)} × ${item.quantity} units</div>
            <div class="fw-bold text-primary small">$${subtotal.toFixed(2)}</div>
          </div>
          <button class="btn btn-sm text-danger" onclick="removeFromCart('${item.id}')"><i class="fas fa-trash"></i></button>
        </div>
      `;
    }
  });

  drawerBody.innerHTML = html;
  if (drawerTotal) drawerTotal.textContent = `$${grandTotal.toFixed(2)}`;
}

function removeFromCart(productId) {
  cartState = cartState.filter(item => item.id !== productId);
  localStorage.setItem('stackly_cart', JSON.stringify(cartState));
  updateHeaderCounters();
  renderCartDrawer();
}

document.addEventListener('DOMContentLoaded', () => {
  updateHeaderCounters();
  renderCartDrawer();
});
