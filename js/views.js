const VIEWS = {
  // Helper: Render a single product card
  renderProductCard(p) {
    const isFav = STATE.isInWishlist(p.id);
    const isComp = STATE.isInCompare(p.id);
    
    // Pick the primary image
    const mainImg = p.images[0];
    
    // Check for badges
    let badgeHTML = "";
    if (p.badge) {
      const badgeClass = p.badge.toLowerCase().replace(" ", "");
      badgeHTML = `<span class="product-badge ${badgeClass}">${p.badge}</span>`;
    }

    return `
      <div class="product-card" data-id="${p.id}">
        <div class="product-card-visual">
          ${badgeHTML}
          <img src="${mainImg}" alt="${p.title}" class="product-card-img" loading="lazy">
          
          <button class="product-wishlist-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); STATE.toggleWishlist('${p.id}')" aria-label="Add to Wishlist">
            <i class="fa${isFav ? 's' : 'r'} fa-heart"></i>
          </button>
          
          <div class="product-card-hover-actions">
            <button class="product-hover-action" onclick="event.stopPropagation(); window.location.hash = '#/product/${p.id}'" title="Quick View">
              <i class="fas fa-eye"></i>
            </button>
            <button class="product-hover-action ${isComp ? 'active' : ''}" onclick="event.stopPropagation(); STATE.toggleCompare('${p.id}')" title="Compare Product">
              <i class="fas fa-exchange-alt"></i>
            </button>
          </div>
        </div>
        
        <div class="product-card-info" onclick="window.location.hash = '#/product/${p.id}'" style="cursor: pointer;">
          <span class="product-card-brand">${p.brand}</span>
          <h3 class="product-card-title">${p.title}</h3>
          
          <div class="product-card-rating">
            <span class="rating-stars">
              ${'<i class="fas fa-star"></i>'.repeat(Math.floor(p.rating))}
              ${p.rating % 1 !== 0 ? '<i class="fas fa-star-half-alt"></i>' : ''}
            </span>
            <span class="rating-count">(${p.reviewsCount})</span>
          </div>
          
          <div class="product-card-pricing">
            <span class="product-price-current">₹${p.discountPrice.toLocaleString('en-IN')}</span>
            <span class="product-price-original">₹${p.originalPrice.toLocaleString('en-IN')}</span>
            <span class="product-price-discount">${Math.round(((p.originalPrice - p.discountPrice) / p.originalPrice) * 100)}% OFF</span>
          </div>
        </div>
        
        <button class="product-card-add-btn" onclick="STATE.addToCart('${p.id}', 1, '${p.sizes[0]}')">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    `;
  },

  // 1. HOME VIEW
  home() {
    // Pick first 4 products for sale section
    const saleProducts = PRODUCTS.slice(0, 4);
    const saleGridHTML = saleProducts.map(p => this.renderProductCard(p)).join("");

    return `
      <!-- --- HERO SECTION --- -->
      <section class="hero-section">
        <div class="hero-bg"></div>
        <div class="hero-particles" id="hero-particles-container">
          <!-- Particles generated in app.js -->
        </div>
        
        <div class="hero-grid">
          <div class="hero-content">
            <span class="hero-tagline">ABC Textile Bangalore</span>
            <h1 class="hero-heading">
              Discover Your<br>
              <span>Signature Style</span>
            </h1>
            <p class="hero-subheading">
              Explore custom-tailored linen shirts, heritage silk sarees, and premium collections for Men, Women & Kids crafted to make every moment unforgettable.
            </p>
            <div class="hero-actions">
              <a href="#/collection/men" class="btn btn-primary hero-btn">Shop Men</a>
              <a href="#/collection/women" class="btn btn-primary hero-btn">Shop Women</a>
              <a href="#/collection/kids" class="btn btn-secondary hero-btn">Shop Kids</a>
            </div>
          </div>
          
          <div class="hero-visual">
            <div class="hero-circle-bg"></div>
            <!-- Floating fashion showcase images -->
            <img src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80" alt="Men collection" class="hero-showcase-img hero-showcase-1">
            <img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80" alt="Women collection" class="hero-showcase-img hero-showcase-2">
          </div>
        </div>
        
        <div class="scroll-indicator">
          <span>Scroll down</span>
          <div class="scroll-mouse">
            <div class="scroll-wheel"></div>
          </div>
        </div>
      </section>

      <!-- --- INFINITE MARQUEE --- -->
      <div style="background: var(--bg-secondary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color); padding: 20px 0; overflow: hidden; white-space: nowrap; width: 100%;">
        <div style="display: inline-block; animation: marquee 30s linear infinite; font-family: var(--font-display); font-size: 1.1rem; font-weight: 700; letter-spacing: 4px; color: var(--accent); text-transform: uppercase;">
          PURE MULBERRY SILK • HANDLOOM WEAVES • ORGANIC BAMBOO COTTON • BELGIAN LINEN • DESIGNER COUTURE • SUITS & TUXEDOS • KANJEEVARAM WEAVES • CUSTOM FITTING & TAILORING &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          PURE MULBERRY SILK • HANDLOOM WEAVES • ORGANIC BAMBOO COTTON • BELGIAN LINEN • DESIGNER COUTURE • SUITS & TUXEDOS • KANJEEVARAM WEAVES • CUSTOM FITTING & TAILORING &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </div>
      </div>
      <style>
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
      </style>

      <!-- --- FEATURED CATEGORIES --- -->
      <section class="section-padding">
        <div class="section-header">
          <span class="section-subtitle">Exquisite Spotlights</span>
          <h2 class="section-title">Shop by Category</h2>
        </div>
        
        <div class="categories-grid">
          <!-- Men -->
          <div class="category-card" onclick="window.location.hash = '#/collection/men'">
            <img src="https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=600&q=80" alt="Men's collection" class="category-card-img" loading="lazy">
            <div class="category-card-overlay"></div>
            <div class="category-card-content">
              <h3 class="category-card-title">Men's Collection</h3>
              <p class="category-card-desc">Giza cotton shirts, heritage khadi kurtas, and luxury Italian wool double-breasted suits.</p>
              <button class="btn btn-text">View Collection</button>
            </div>
          </div>
          
          <!-- Women -->
          <div class="category-card" onclick="window.location.hash = '#/collection/women'">
            <img src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80" alt="Women's collection" class="category-card-img" loading="lazy">
            <div class="category-card-overlay"></div>
            <div class="category-card-content">
              <h3 class="category-card-title">Women's Collection</h3>
              <p class="category-card-desc">Pure mulberry silk Kanjeevarams, floral Anarkalis, satin dresses, and leather accessories.</p>
              <button class="btn btn-text">View Collection</button>
            </div>
          </div>
          
          <!-- Kids -->
          <div class="category-card" onclick="window.location.hash = '#/collection/kids'">
            <img src="https://images.unsplash.com/photo-1622295057088-7b120f24a83e?auto=format&fit=crop&w=600&q=80" alt="Kids collection" class="category-card-img" loading="lazy">
            <div class="category-card-overlay"></div>
            <div class="category-card-content">
              <h3 class="category-card-title">Kids Collection</h3>
              <p class="category-card-desc">Playful tulle princess gowns, Banarasi brocade sherwanis, and organic onesies.</p>
              <button class="btn btn-text">View Collection</button>
            </div>
          </div>
        </div>
      </section>

      <!-- --- TOP SALE & TRENDING SECTION --- -->
      <section class="section-padding" style="background: var(--bg-secondary);">
        <div class="section-header">
          <span class="section-subtitle">Trending Offers</span>
          <h2 class="section-title">Top Sellers & Sale Drops</h2>
        </div>
        
        <div class="products-grid">
          ${saleGridHTML}
        </div>
      </section>

      <!-- --- CUSTOMER TESTIMONIALS --- -->
      <section class="section-padding">
        <div class="section-header">
          <span class="section-subtitle">Voices of Trust</span>
          <h2 class="section-title">What Our Customers Say</h2>
        </div>
        
        <div class="about-stats" style="margin-top:0;">
          <div class="stat-box" style="text-align: left; position: relative;">
            <i class="fas fa-quote-left" style="font-size: 1.5rem; color: var(--accent); opacity: 0.3; position: absolute; top: 20px; right: 20px;"></i>
            <div class="rating-stars" style="margin-bottom: 15px;">
              <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
            </div>
            <p style="font-size: 0.95rem; line-height: 1.6; color: var(--text-secondary); margin-bottom: 20px;">
              "The Varanasi Kanjeevaram Saree I bought is spectacular. The weaving weight and fabric sheen represent true Indian heritage. Shopping online felt like a luxury showroom visit!"
            </p>
            <h4 style="font-family: var(--font-accent); font-weight:600;">Aishwarya Iyer</h4>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Bangalore, India</span>
          </div>
          
          <div class="stat-box" style="text-align: left; position: relative;">
            <i class="fas fa-quote-left" style="font-size: 1.5rem; color: var(--accent); opacity: 0.3; position: absolute; top: 20px; right: 20px;"></i>
            <div class="rating-stars" style="margin-bottom: 15px;">
              <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
            </div>
            <p style="font-size: 0.95rem; line-height: 1.6; color: var(--text-secondary); margin-bottom: 20px;">
              "Perfect slim tailored fit on the Giza cotton shirts. The fabric quality is easily comparable to top Italian designers. Very smooth checkout and fast delivery in Bangalore."
            </p>
            <h4 style="font-family: var(--font-accent); font-weight:600;">Dr. Sandeep Kumar</h4>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Indiranagar, Bangalore</span>
          </div>
          
          <div class="stat-box" style="text-align: left; position: relative;">
            <i class="fas fa-quote-left" style="font-size: 1.5rem; color: var(--accent); opacity: 0.3; position: absolute; top: 20px; right: 20px;"></i>
            <div class="rating-stars" style="margin-bottom: 15px;">
              <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
            </div>
            <p style="font-size: 0.95rem; line-height: 1.6; color: var(--text-secondary); margin-bottom: 20px;">
              "Purchased bamboo cotton onesies for my baby. It's incredibly soft and breathable. No skin issues or color bleeding after multiple machine washes. Highly recommended!"
            </p>
            <h4 style="font-family: var(--font-accent); font-weight:600;">Maria D'Souza</h4>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Koramangala, Bangalore</span>
          </div>
        </div>
      </section>

      <!-- --- STORE FAQS ACCORDION --- -->
      <section class="section-padding" style="background: var(--bg-secondary);">
        <div class="section-header">
          <span class="section-subtitle">Clarify Concerns</span>
          <h2 class="section-title">Frequently Asked Questions</h2>
        </div>
        
        <div class="specs-accordion" style="max-width: 800px; margin: 0 auto;">
          <div class="accordion-item">
            <button class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')">
              <span>Do you provide customized tailoring and fitting options?</span>
              <i class="fas fa-chevron-down accordion-icon"></i>
            </button>
            <div class="accordion-content">
              <p style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
                Yes! We offer professional custom fitting at our flagship showroom in Bangalore. For online orders, you can leave custom measurement requests or schedule a virtual tailoring session via WhatsApp.
              </p>
            </div>
          </div>
          
          <div class="accordion-item">
            <button class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')">
              <span>How do I verify the authenticity of your Silk Sarees?</span>
              <i class="fas fa-chevron-down accordion-icon"></i>
            </button>
            <div class="accordion-content">
              <p style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
                All our Kanjeevaram and Banarasi Silk sarees carry official handloom certificates, marking 100% pure silk and authentic silver/gold thread zari weaving. Each saree is dispatched with a unique hologram badge of purity.
              </p>
            </div>
          </div>

          <div class="accordion-item">
            <button class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')">
              <span>What is your delivery timeframe for orders in Bangalore and globally?</span>
              <i class="fas fa-chevron-down accordion-icon"></i>
            </button>
            <div class="accordion-content">
              <p style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.6;">
                For orders within Bangalore, we offer same-day or next-day express delivery. Domestic orders in India take 2-4 business days. International express shipping takes 5-9 business days depending on customs clearance.
              </p>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  // 2. COLLECTION VIEW
  collection(categoryName) {
    const title = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
    
    // Generate distinct lists for filters based on category
    const categoryProducts = PRODUCTS.filter(p => p.category === categoryName);
    
    // Dynamic Filter lists
    const uniqueTypes = [...new Set(categoryProducts.map(p => p.type))];
    const uniqueBrands = [...new Set(categoryProducts.map(p => p.brand))];
    const uniqueColors = [];
    categoryProducts.forEach(p => {
      p.colors.forEach(col => {
        if (!uniqueColors.some(c => c.name === col.name)) {
          uniqueColors.push(col);
        }
      });
    });

    const categoryCheckboxesHTML = uniqueTypes.map((type, idx) => `
      <label class="filter-checkbox-label">
        <input type="checkbox" class="filter-checkbox type-filter" value="${type}">
        <span>${type.charAt(0).toUpperCase() + type.slice(1)}</span>
      </label>
    `).join("");

    const brandCheckboxesHTML = uniqueBrands.map(brand => `
      <label class="filter-checkbox-label">
        <input type="checkbox" class="filter-checkbox brand-filter" value="${brand}">
        <span>${brand}</span>
      </label>
    `).join("");

    const colorSwatchesHTML = uniqueColors.map(color => `
      <div class="color-swatch color-filter" data-color="${color.name}" style="background-color: ${color.hex};" title="${color.name}"></div>
    `).join("");

    return `
      <div class="collection-container">
        <!-- FILTER SIDEBAR -->
        <aside class="filters-sidebar">
          <div class="filter-section">
            <h3 class="filter-title">Search</h3>
            <div class="filter-search-box">
              <input type="text" class="filter-search-input" id="col-search" placeholder="Search collection...">
              <i class="fas fa-search filter-search-icon"></i>
            </div>
          </div>
          
          <div class="filter-section">
            <h3 class="filter-title">Categories</h3>
            <div class="filter-list">
              ${categoryCheckboxesHTML}
            </div>
          </div>
          
          <div class="filter-section">
            <h3 class="filter-title">Brands</h3>
            <div class="filter-list">
              ${brandCheckboxesHTML}
            </div>
          </div>

          <div class="filter-section">
            <h3 class="filter-title">Colors</h3>
            <div class="color-swatch-list">
              ${colorSwatchesHTML}
            </div>
          </div>

          <div class="filter-section">
            <h3 class="filter-title">Sizes</h3>
            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
              ${["XS", "S", "M", "L", "XL", "XXL", "One Size"].map(sz => `
                <button class="size-btn filter-size" data-size="${sz}" style="width: 38px; height: 38px; font-size: 0.75rem;">${sz}</button>
              `).join("")}
            </div>
          </div>

          <div class="filter-section">
            <h3 class="filter-title">Price Range</h3>
            <div class="price-slider-wrap">
              <input type="range" class="price-range-slider" id="price-slider" min="1000" max="30000" step="500" value="30000">
              <div class="price-range-values">
                <span>₹1,000</span>
                <span id="price-slider-label">₹30,000</span>
              </div>
            </div>
          </div>

          <div class="filter-section">
            <h3 class="filter-title">Stock Availability</h3>
            <div class="filter-list">
              <label class="filter-checkbox-label">
                <input type="checkbox" class="filter-checkbox availability-filter" value="In Stock">
                <span>In Stock</span>
              </label>
              <label class="filter-checkbox-label">
                <input type="checkbox" class="filter-checkbox availability-filter" value="Low Stock">
                <span>Low Stock</span>
              </label>
            </div>
          </div>

          <button class="btn btn-secondary" id="clear-filters-btn" style="width: 100%; margin-top: 10px; padding: 10px;">Reset Filters</button>
        </aside>

        <!-- MAIN PRODUCTS GRID -->
        <div class="collection-main">
          <div class="collection-toolbar">
            <div class="results-count">
              Showing <span id="displayed-products-count">${categoryProducts.length}</span> luxury products
            </div>
            
            <div class="sort-select-wrapper">
              <label for="sort-select" style="font-size: 0.85rem; color: var(--text-secondary);">Sort By:</label>
              <select id="sort-select" class="sort-select">
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Customer Rating</option>
              </select>
            </div>
          </div>

          <div class="products-grid" id="collection-products-grid">
            <!-- Dynamic products loaded in app.js -->
          </div>
        </div>
      </div>
    `;
  },

  // 3. PRODUCT DETAIL VIEW
  detail(productId) {
    const p = PRODUCTS.find(prod => prod.id === productId);
    if (!p) {
      return `<div class="section-padding" style="text-align:center;"><h2>Product not found.</h2><a href="#/" class="btn btn-primary" style="margin-top:20px;">Back Home</a></div>`;
    }

    // Related products (from same category, excluding current product)
    const related = PRODUCTS.filter(prod => prod.category === p.category && prod.id !== p.id).slice(0, 3);
    const relatedHTML = related.map(prod => this.renderProductCard(prod)).join("");

    // Thumbnails layout
    const thumbsHTML = p.images.map((img, idx) => `
      <div class="detail-thumb ${idx === 0 ? 'active' : ''}" data-idx="${idx}" onclick="VIEWS.switchDetailImage(this, '${img}')">
        <img src="${img}" alt="${p.title} thumbnail ${idx + 1}">
      </div>
    `).join("");

    // Size select
    const sizeBtnsHTML = p.sizes.map((sz, idx) => `
      <button class="size-btn detail-size-select ${idx === 0 ? 'active' : ''}" data-size="${sz}" onclick="VIEWS.selectDetailSize(this)">${sz}</button>
    `).join("");

    // Color selectors
    const colorBtnsHTML = p.colors.map((col, idx) => `
      <div class="color-btn detail-color-select ${idx === 0 ? 'active' : ''}" data-color="${col.name}" style="background-color: ${col.hex};" onclick="VIEWS.selectDetailColor(this)" title="${col.name}"></div>
    `).join("");

    // Specs table
    const specsRows = Object.entries(p.specs).map(([key, val]) => `
      <tr>
        <td>${key}</td>
        <td>${val}</td>
      </tr>
    `).join("");

    // Features bullets
    const featuresList = p.features.map(f => `<li><i class="fas fa-check-circle" style="color:var(--accent); margin-right:10px;"></i> ${f}</li>`).join("");

    // Customer reviews list
    const reviewsHTML = p.reviewsList.map(rev => `
      <div style="border-bottom: 1px solid var(--border-color); padding: 15px 0;">
        <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
          <h5 style="font-family:var(--font-accent); font-weight:600;">${rev.user}</h5>
          <span style="font-size:0.8rem; color:var(--text-muted);">${rev.date}</span>
        </div>
        <div class="rating-stars" style="font-size:0.75rem; margin-bottom:10px;">
          ${'<i class="fas fa-star"></i>'.repeat(rev.rating)}
          ${'<i class="far fa-star"></i>'.repeat(5 - rev.rating)}
        </div>
        <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.5;">"${rev.comment}"</p>
      </div>
    `).join("");

    return `
      <div class="detail-grid">
        <!-- LEFT: GALLERY -->
        <div class="detail-gallery">
          <div class="detail-main-image-wrap" id="zoom-container">
            <img src="${p.images[0]}" alt="${p.title}" class="detail-main-image" id="detail-main-img-view">
          </div>
          <div class="detail-thumbnails">
            ${thumbsHTML}
          </div>
        </div>

        <!-- RIGHT: DETAILS INFO -->
        <div class="detail-info">
          <span class="detail-brand">${p.brand}</span>
          <h1 class="detail-title">${p.title}</h1>
          
          <div class="detail-rating-wrap">
            <span class="rating-stars">
              ${'<i class="fas fa-star"></i>'.repeat(Math.floor(p.rating))}
              ${p.rating % 1 !== 0 ? '<i class="fas fa-star-half-alt"></i>' : ''}
            </span>
            <span style="font-weight: 600;">${p.rating} Stars</span>
            <span class="rating-count">(${p.reviewsCount} verified reviews)</span>
          </div>

          <div class="detail-price-wrap">
            <span class="detail-price-current">₹${p.discountPrice.toLocaleString('en-IN')}</span>
            <span class="detail-price-original">₹${p.originalPrice.toLocaleString('en-IN')}</span>
            <span class="detail-price-discount">${Math.round(((p.originalPrice - p.discountPrice) / p.originalPrice) * 100)}% OFF</span>
          </div>

          <p class="detail-desc">${p.description}</p>

          <!-- Colors Select -->
          <div class="detail-options-block">
            <span class="options-title">Color Options:</span>
            <div class="color-selector" id="detail-colors-wrap">
              ${colorBtnsHTML}
            </div>
          </div>

          <!-- Sizes Select -->
          <div class="detail-options-block">
            <span class="options-title">Select Size:</span>
            <div class="size-selector" id="detail-sizes-wrap">
              ${sizeBtnsHTML}
            </div>
          </div>

          <!-- Quantity, Add to Cart & Buy -->
          <div class="qty-buy-wrap">
            <div class="qty-selector">
              <button class="qty-btn" onclick="VIEWS.changeQty(-1)"><i class="fas fa-minus"></i></button>
              <div class="qty-val" id="detail-qty-val">1</div>
              <button class="qty-btn" onclick="VIEWS.changeQty(1)"><i class="fas fa-plus"></i></button>
            </div>
            
            <div class="detail-actions">
              <button class="btn btn-primary detail-btn" onclick="VIEWS.triggerAddToCart('${p.id}')">
                <i class="fas fa-shopping-cart"></i> Add to Cart
              </button>
              <button class="btn btn-secondary detail-btn" onclick="VIEWS.triggerBuyNow('${p.id}')" style="background:var(--text-primary); color:var(--bg-primary); border:none;">
                Buy Now
              </button>
            </div>
          </div>

          <div style="display:flex; gap:20px; font-size:0.85rem; color:var(--text-secondary); border-top: 1px solid var(--border-color); padding-top:20px; margin-top:10px;">
            <span><i class="fas fa-truck" style="color:var(--accent); margin-right:8px;"></i> Free express delivery inside Bangalore</span>
            <span><i class="fas fa-undo" style="color:var(--accent); margin-right:8px;"></i> 7-day home exchange</span>
          </div>

          <!-- ACCORDION FOR SPECS & FAQS -->
          <div class="specs-accordion">
            <!-- Features and Details -->
            <div class="accordion-item open">
              <button class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')">
                <span>Highlights & Features</span>
                <i class="fas fa-chevron-down accordion-icon"></i>
              </button>
              <div class="accordion-content">
                <ul style="display:flex; flex-direction:column; gap:12px; font-size:0.9rem; color:var(--text-secondary);">
                  ${featuresList}
                </ul>
              </div>
            </div>

            <!-- Technical Specifications -->
            <div class="accordion-item">
              <button class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')">
                <span>Product Specifications</span>
                <i class="fas fa-chevron-down accordion-icon"></i>
              </button>
              <div class="accordion-content">
                <table class="specs-table">
                  <tbody>
                    ${specsRows}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Customer Reviews -->
            <div class="accordion-item">
              <button class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')">
                <span>Customer Reviews (${p.reviewsCount})</span>
                <i class="fas fa-chevron-down accordion-icon"></i>
              </button>
              <div class="accordion-content">
                <div style="display:flex; flex-direction:column; gap:15px;">
                  ${reviewsHTML}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- RELATED PRODUCTS -->
      <section class="section-padding" style="background:var(--bg-secondary); border-top:1px solid var(--border-color);">
        <div class="section-header">
          <span class="section-subtitle">curated pairings</span>
          <h2 class="section-title">Related Products</h2>
        </div>
        <div class="products-grid">
          ${relatedHTML}
        </div>
      </section>
    `;
  },

  // Switch large image from thumbnail click
  switchDetailImage(el, src) {
    document.querySelectorAll(".detail-thumb").forEach(t => t.classList.remove("active"));
    el.classList.add("active");
    const viewImg = document.getElementById("detail-main-img-view");
    if (viewImg) viewImg.src = src;
  },

  // Color & size selects handlers (temporary store on buttons active status)
  selectDetailSize(el) {
    document.querySelectorAll(".detail-size-select").forEach(b => b.classList.remove("active"));
    el.classList.add("active");
  },

  selectDetailColor(el) {
    document.querySelectorAll(".detail-color-select").forEach(b => b.classList.remove("active"));
    el.classList.add("active");
  },

  changeQty(change) {
    const qtyVal = document.getElementById("detail-qty-val");
    if (!qtyVal) return;
    let val = parseInt(qtyVal.textContent) || 1;
    val = Math.max(1, val + change);
    qtyVal.textContent = val;
  },

  triggerAddToCart(productId) {
    const sizeEl = document.querySelector(".detail-size-select.active");
    const colorEl = document.querySelector(".detail-color-select.active");
    const qtyEl = document.getElementById("detail-qty-val");

    const size = sizeEl ? sizeEl.getAttribute("data-size") : "M";
    const color = colorEl ? colorEl.getAttribute("data-color") : "";
    const qty = qtyEl ? parseInt(qtyEl.textContent) : 1;

    STATE.addToCart(productId, qty, size, color);
  },

  triggerBuyNow(productId) {
    this.triggerAddToCart(productId);
    // Open cart drawer
    const cartDrawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    if (cartDrawer && backdrop) {
      cartDrawer.classList.add("open");
      backdrop.classList.add("show");
    }
  },

  // 4. ABOUT PAGE VIEW
  about() {
    return `
      <!-- STORY BLOCK -->
      <section class="section-padding">
        <div class="hero-grid" style="grid-template-columns: 0.9fr 1.1fr; align-items:center;">
          <div class="hero-visual" style="height:480px;">
            <img src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80" alt="Weaving fabrics" style="border-radius:16px; width:80%; height:100%; object-fit:cover; border:1px solid var(--border-color); box-shadow:var(--shadow-primary);">
          </div>
          
          <div class="hero-content">
            <span class="hero-tagline">Since 2006</span>
            <h1 class="hero-heading" style="font-size:3rem;">Crafting Luxury, <br><span>Preserving Heritage</span></h1>
            <p class="hero-subheading" style="max-width:100%;">
              Founded in the weaving heartlands of Bangalore, ABC Textile has been synonymous with pure luxury, exquisite craftsmanship, and timeless textiles. Over two decades, we have evolved from a boutique handloom cluster into a premium fashion label that balances vintage Indian weaving legacies with cutting-edge 2026 style aesthetics.
            </p>
            <p style="color:var(--text-secondary); line-height:1.6; font-size:0.95rem;">
              Our commitment is to source authentic mulberry silktwines, Belgian flaxes, and certified long-staple organic cotton directly from trusted artisan families. By eliminating middlemen, we reward local weaving communities and ensure absolute material excellence for our discerning clientele.
            </p>
          </div>
        </div>
      </section>

      <!-- STATISTICS COUNTERS -->
      <section class="section-padding" style="background: var(--bg-secondary); border-top:1px solid var(--border-color); border-bottom:1px solid var(--border-color);">
        <div class="section-header">
          <span class="section-subtitle">Our Impact</span>
          <h2 class="section-title">The ABC Textile Legacy in Figures</h2>
        </div>
        
        <div class="about-stats">
          <div class="stat-box">
            <div class="stat-number" data-target="50000">0</div>
            <div class="stat-label">Happy Customers</div>
          </div>
          
          <div class="stat-box">
            <div class="stat-number" data-target="10000">0</div>
            <div class="stat-label">Luxury Products</div>
          </div>
          
          <div class="stat-box">
            <div class="stat-number" data-target="200">0</div>
            <div class="stat-label">Artisan Partners</div>
          </div>
          
          <div class="stat-box">
            <div class="stat-number" data-target="20">0</div>
            <div class="stat-label">Years of Experience</div>
          </div>
        </div>
      </section>

      <!-- HISTORICAL TIMELINE -->
      <section class="section-padding">
        <div class="section-header">
          <span class="section-subtitle">Our Journey</span>
          <h2 class="section-title">Key Milestones & Growth</h2>
        </div>
        
        <div class="timeline">
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-date">2006</div>
            <div class="timeline-content">
              <h4 style="font-family:var(--font-accent); font-weight:600; margin-bottom:8px;">The Loom Inception</h4>
              <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.5;">Started with only 3 handlooms in Bangalore city, focusing on custom pure-zari Kanjeevarams for local weddings.</p>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-date">2012</div>
            <div class="timeline-content">
              <h4 style="font-family:var(--font-accent); font-weight:600; margin-bottom:8px;">Bangalore Showroom</h4>
              <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.5;">Inaugurated our flagship multi-floor couture studio in Commercial Street, capturing major wedding circles across South India.</p>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-date">2018</div>
            <div class="timeline-content">
              <h4 style="font-family:var(--font-accent); font-weight:600; margin-bottom:8px;">Eco-Cotton & Linen Launch</h4>
              <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.5;">Expanded into ethical men's linen, introducing bamboo fiber blended fabrics and zero-chemical natural vegetable dye palettes.</p>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-date">2026</div>
            <div class="timeline-content">
              <h4 style="font-family:var(--font-accent); font-weight:600; margin-bottom:8px;">Digital Global Delivery</h4>
              <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.5;">Launched our futuristic web experience, shipping pure luxury weaves to patrons across North America, Europe, and the Middle East.</p>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  // 5. CONTACT PAGE VIEW
  contact() {
    return `
      <section class="section-padding">
        <div class="section-header">
          <span class="section-subtitle">Reach Us</span>
          <h2 class="section-title">Get in Touch with Our Studio</h2>
        </div>
        
        <div class="contact-grid">
          <!-- LEFT: DETAILS -->
          <div class="contact-info-list">
            <div class="contact-item">
              <div class="contact-icon-box"><i class="fas fa-map-marker-alt"></i></div>
              <div>
                <h4 class="contact-item-title">Flagship Showroom</h4>
                <p class="contact-item-desc">
                  ABC Textile Arcade, Near Commercial Street,<br>
                  Shivajinagar, Bangalore - 560001,<br>
                  Karnataka, India
                </p>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon-box"><i class="fas fa-phone-alt"></i></div>
              <div>
                <h4 class="contact-item-title">Phone & WhatsApp Support</h4>
                <p class="contact-item-desc">
                  Retail Enquiries: +91 80 4999 8888<br>
                  Tailoring & Fittings (WhatsApp): +91 99999 99999
                </p>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon-box"><i class="fas fa-envelope"></i></div>
              <div>
                <h4 class="contact-item-title">E-Mail Address</h4>
                <p class="contact-item-desc">
                  Customer Care: care@abctextile.com<br>
                  Custom Orders: design@abctextile.com
                </p>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon-box"><i class="fas fa-clock"></i></div>
              <div>
                <h4 class="contact-item-title">Business Hours</h4>
                <p class="contact-item-desc">
                  Monday to Sunday: 10:30 AM - 09:00 PM (IST)<br>
                  Flagship Store remains open on Public Holidays.
                </p>
              </div>
            </div>
            
            <!-- GOOGLE MAP PLACEHOLDER -->
            <div style="border-radius:16px; border:1px solid var(--border-color); overflow:hidden; height:240px; box-shadow:var(--shadow-primary);">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.8931139439265!2d77.6062778!3d12.9786968!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae167ba3d63d6f%3A0x6b4ee99c381c81ef!2sCommercial%20St%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style="border:0; filter: contrast(1.1) invert(0.9) hue-rotate(180deg);" 
                allowfullscreen="" 
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade"
                title="Google Maps Store Location"
              ></iframe>
            </div>
          </div>

          <!-- RIGHT: FORM -->
          <form class="contact-form" id="store-contact-form" onsubmit="event.preventDefault(); VIEWS.handleContactSubmit();">
            <h3 style="font-family:var(--font-display); font-size:1.4rem; font-weight:700; margin-bottom:10px;">Send a Message</h3>
            
            <div class="form-group">
              <label class="form-label" for="contact-name">Full Name</label>
              <input type="text" id="contact-name" class="form-input" placeholder="Enter your name" required>
            </div>

            <div class="form-group">
              <label class="form-label" for="contact-email">Email Address</label>
              <input type="email" id="contact-email" class="form-input" placeholder="Enter your email" required>
            </div>

            <div class="form-group">
              <label class="form-label" for="contact-phone">Phone Number</label>
              <input type="tel" id="contact-phone" class="form-input" placeholder="Enter 10-digit number" pattern="[0-9]{10}">
            </div>

            <div class="form-group">
              <label class="form-label" for="contact-subject">Subject</label>
              <input type="text" id="contact-subject" class="form-input" placeholder="Fitting consultation, bulk order, silk certification..." required>
            </div>

            <div class="form-group">
              <label class="form-label" for="contact-message">Your Message</label>
              <textarea id="contact-message" class="form-input" placeholder="Write details here..." required></textarea>
            </div>
            
            <button type="submit" class="btn btn-primary" style="width:100%; padding:16px;">Send Message</button>
          </form>
        </div>
      </section>
    `;
  },

  handleContactSubmit() {
    const name = document.getElementById("contact-name").value;
    const email = document.getElementById("contact-email").value;
    const subject = document.getElementById("contact-subject").value;
    const msg = document.getElementById("contact-message").value;

    if (!name || !email || !subject || !msg) {
      STATE.showToast("Please fill in all required fields", "warning");
      return;
    }

    // Success animation triggering toast
    STATE.showToast(`Thank you, ${name}! Your enquiry has been sent.`, "success");
    
    // Clear form
    const form = document.getElementById("store-contact-form");
    if (form) form.reset();
  }
};
