/* 
 * STACKLY WHOLESALE E-COMMERCE PLATFORM - PRODUCT CATALOG DATA
 */

const productsData = [
  {
    id: 'prod-001',
    name: 'Ultra-Fast Industrial Wireless Router X900',
    category: 'Electronics',
    price: 185.00,
    originalPrice: 240.00,
    moq: 10,
    stock: 450,
    rating: 4.9,
    reviewsCount: 128,
    supplier: 'TechNova Global Wholesale',
    country: 'United States',
    verified: true,
    image: 'images/prod-router.webp',
    description: 'High-speed dual-band enterprise industrial 5G router with robust metal casing designed for warehouse logistics & automated facilities.'
  },
  {
    id: 'prod-002',
    name: 'Premium Ergonomic Executive Mesh Office Chair',
    category: 'Office Supplies',
    price: 74.50,
    originalPrice: 95.00,
    moq: 20,
    stock: 1200,
    rating: 4.8,
    reviewsCount: 215,
    supplier: 'ComfortWork Furnishings',
    country: 'Germany',
    verified: true,
    image: 'images/showcase-1.webp',
    description: 'Heavy-duty lumbar support mesh chair for commercial corporate offices. BIFMA certified with 3D adjustable armrests.'
  },
  {
    id: 'prod-003',
    name: 'Organic Cold-Pressed Extra Virgin Olive Oil (5L Tin)',
    category: 'Food & Beverage',
    price: 32.00,
    originalPrice: 42.00,
    moq: 50,
    stock: 800,
    rating: 4.9,
    reviewsCount: 89,
    supplier: 'Mediterranean Agro Co.',
    country: 'Greece',
    verified: true,
    image: 'images/showcase-3.webp',
    description: '100% pure organic extra virgin olive oil bulk packaging for restaurants, supermarkets, and food processing plants.'
  },
  {
    id: 'prod-004',
    name: 'Heavy-Duty Corrugated Shipping Boxes (Pack of 50)',
    category: 'Industrial Products',
    price: 18.20,
    originalPrice: 24.00,
    moq: 100,
    stock: 5000,
    rating: 4.7,
    reviewsCount: 340,
    supplier: 'PackPro Logistics Supplies',
    country: 'China',
    verified: true,
    image: 'images/cardboard-box-cargo.webp',
    description: 'Double-wall ECT-44 heavy duty packaging boxes for e-commerce distribution centers and bulk cargo storage.'
  },
  {
    id: 'prod-005',
    name: 'Natural Hydrating Botanical Facial Serum (100ml)',
    category: 'Beauty',
    price: 12.50,
    originalPrice: 19.99,
    moq: 100,
    stock: 3200,
    rating: 4.9,
    reviewsCount: 412,
    supplier: 'LuxeGlow Cosmetics Corp.',
    country: 'South Korea',
    verified: true,
    image: 'images/prod-robot.webp',
    description: 'Hyaluronic acid & Vitamin C infused botanical facial serum for private label beauty retailers and salon chains.'
  },
  {
    id: 'prod-006',
    name: 'Commercial Stainless Steel Espresso Machine',
    category: 'Food & Beverage',
    price: 890.00,
    originalPrice: 1150.00,
    moq: 2,
    stock: 45,
    rating: 5.0,
    reviewsCount: 64,
    supplier: 'Milano Barista Equipment',
    country: 'Italy',
    verified: true,
    image: 'images/prod-light.webp',
    description: 'Dual boiler dual group professional espresso coffee maker with PID temperature controller for cafes & hotel lines.'
  },
  {
    id: 'prod-007',
    name: 'Unisex Heavyweight Cotton Wholesale Hoodies',
    category: 'Fashion',
    price: 14.80,
    originalPrice: 22.00,
    moq: 50,
    stock: 2500,
    rating: 4.8,
    reviewsCount: 178,
    supplier: 'ApparelCraft Manufacturing',
    country: 'Turkey',
    verified: true,
    image: 'images/prod-apparel.webp',
    description: '400 GSM fleece french terry custom printable blank hoodies for streetwear fashion brands and wholesale distributors.'
  },
  {
    id: 'prod-008',
    name: 'Smart Noise-Cancelling Bluetooth Headphones',
    category: 'Electronics',
    price: 42.00,
    originalPrice: 65.00,
    moq: 25,
    stock: 950,
    rating: 4.7,
    reviewsCount: 310,
    supplier: 'SoundWave Electronics Ltd',
    country: 'Taiwan',
    verified: true,
    image: 'images/prod-headphones.webp',
    description: 'Active Noise Cancellation over-ear wireless headset with 40-hour battery life and custom branding capability.'
  }
];

// Quick View Modal Renderer
function openQuickViewModal(productId) {
  const prod = productsData.find(p => p.id === productId);
  if (!prod) return;

  const modalHtml = `
    <div class="modal fade" id="quickViewModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title fw-bold">Wholesale Product Detail</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body p-4">
            <div class="row g-4">
              <div class="col-md-6">
                <img src="${prod.image}" class="img-fluid rounded shadow-sm" alt="${prod.name}">
              </div>
              <div class="col-md-6">
                <span class="badge bg-warning text-dark mb-2">${prod.category}</span>
                <h4 class="fw-bold mb-2">${prod.name}</h4>
                <p class="text-muted small mb-2"><i class="fas fa-store text-warning me-1"></i> Supplier: ${prod.supplier} (${prod.country})</p>
                <div class="d-flex align-items-center gap-2 mb-3">
                  <div class="text-warning small"><i class="fas fa-star"></i> ${prod.rating}</div>
                  <span class="text-muted small">(${prod.reviewsCount} verified reviews)</span>
                </div>
                <div class="p-3 bg-light rounded mb-3">
                  <div class="fs-3 fw-bold text-primary">$${prod.price.toFixed(2)} <span class="fs-6 text-muted font-normal">/ unit</span></div>
                  <div class="text-danger small text-decoration-line-through">$${prod.originalPrice.toFixed(2)} list price</div>
                </div>
                <ul class="list-unstyled small mb-4">
                  <li class="mb-1"><strong>MOQ:</strong> ${prod.moq} Units</li>
                  <li class="mb-1"><strong>Stock:</strong> ${prod.stock} Available in Warehouse</li>
                  <li class="mb-1"><strong>Shipping:</strong> Ships within 48 Hours</li>
                </ul>
                <div class="d-flex gap-2">
                  <input type="number" class="form-control" value="${prod.moq}" min="${prod.moq}" style="width: 90px;">
                  <button class="btn btn-primary-orange flex-grow-1" onclick="addToCart('${prod.id}')">
                    <i class="fas fa-shopping-cart"></i> Add to Bulk Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const existing = document.getElementById('quickViewModal');
  if (existing) existing.remove();

  document.body.insertAdjacentHTML('beforeend', modalHtml);
  const bsModal = new bootstrap.Modal(document.getElementById('quickViewModal'));
  bsModal.show();
}
