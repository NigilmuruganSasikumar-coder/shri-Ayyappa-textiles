const APP = {
  activeFilters: {
    search: "",
    types: [],
    brands: [],
    sizes: [],
    colors: [],
    maxPrice: 30000,
    availability: []
  },

  init() {
    STATE.init();
    
    // Setup cursors
    this.setupCursors();
    
    // Setup Global Event Listeners
    this.setupGlobalEvents();
    
    // Bind Drawer backdrop events
    this.setupDrawers();

    // Setup Live Search
    this.setupLiveSearch();

    // Setup Newsletter
    this.setupNewsletter();

    // Trigger Initial Router
    this.handleRouting();
    window.addEventListener("hashchange", () => this.handleRouting());

    // Listen for state updates to keep UI synced
    document.addEventListener("statechange", () => this.syncUI());
    this.syncUI();

    // Hide Initial Loader
    setTimeout(() => {
      const loader = document.getElementById("page-loader");
      if (loader) loader.classList.add("hidden");
    }, 800);
  },

  // --- ROUTER & TRANSITIONS ---
  handleRouting() {
    const hash = window.location.hash || "#/";
    const appViewport = document.getElementById("app-viewport");
    if (!appViewport) return;

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Transition effect
    appViewport.style.opacity = "0";

    setTimeout(() => {
      // Route matching
      if (hash === "#/") {
        appViewport.innerHTML = VIEWS.home();
        this.updateActiveNavLink("home");
        this.setupHomeAnimations();
      } 
      else if (hash.startsWith("#/collection/")) {
        const cat = hash.split("/")[2]; // men, women, kids
        appViewport.innerHTML = VIEWS.collection(cat);
        this.updateActiveNavLink(cat);
        this.initCollectionPage(cat);
      } 
      else if (hash.startsWith("#/product/")) {
        const id = hash.split("/")[2];
        appViewport.innerHTML = VIEWS.detail(id);
        this.updateActiveNavLink("");
        this.initDetailPage(id);
        STATE.addToRecentlyViewed(id);
      } 
      else if (hash === "#/about") {
        appViewport.innerHTML = VIEWS.about();
        this.updateActiveNavLink("about");
        this.setupAboutCounters();
      } 
      else if (hash === "#/contact") {
        appViewport.innerHTML = VIEWS.contact();
        this.updateActiveNavLink("contact");
      } 
      else {
        // Fallback Home
        appViewport.innerHTML = VIEWS.home();
        this.updateActiveNavLink("home");
      }

      // Re-trigger visual style transitions
      appViewport.style.opacity = "1";
    }, 250);
  },

  updateActiveNavLink(route) {
    document.querySelectorAll(".nav-link").forEach(link => {
      if (link.getAttribute("data-route") === route) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
    
    // Close mobile menu drawer on routing
    this.closeDrawer("mobile-menu-drawer", "mobile-menu-backdrop");
  },

  // --- CUSTOM CURSORS ---
  setupCursors() {
    const dot = document.getElementById("cursor-dot");
    const outline = document.getElementById("cursor-outline");
    if (!dot || !outline) return;

    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.top = `${mouseY}px`;
      dot.style.left = `${mouseX}px`;
    });

    // Lag outline effect
    function animateOutline() {
      posX += (mouseX - posX) * 0.15;
      posY += (mouseY - posY) * 0.15;
      outline.style.top = `${posY}px`;
      outline.style.left = `${posX}px`;
      requestAnimationFrame(animateOutline);
    }
    animateOutline();

    // Hover scale effect
    document.addEventListener("mouseover", (e) => {
      const target = e.target.closest("a, button, .category-card, .product-card, input, select");
      if (target) {
        outline.style.transform = "translate(-50%, -50%) scale(1.6)";
        outline.style.borderColor = "var(--accent)";
      }
    });

    document.addEventListener("mouseout", (e) => {
      const target = e.target.closest("a, button, .category-card, .product-card, input, select");
      if (target) {
        outline.style.transform = "translate(-50%, -50%) scale(1)";
        outline.style.borderColor = "var(--accent)";
      }
    });
  },

  // --- DRAWERS CONTROLLER ---
  setupDrawers() {
    const triggers = [
      { trigger: "cart-trigger", drawer: "cart-drawer", backdrop: "cart-backdrop" },
      { trigger: "wishlist-trigger", drawer: "wishlist-drawer", backdrop: "wishlist-backdrop" },
      { trigger: "theme-trigger", drawer: "theme-drawer", backdrop: "theme-backdrop" },
      { trigger: "compare-trigger", drawer: "compare-modal", backdrop: "compare-backdrop" },
      { trigger: "search-trigger", drawer: "search-drawer", backdrop: "search-backdrop" },
      { trigger: "mobile-toggle", drawer: "mobile-menu-drawer", backdrop: "mobile-menu-backdrop" }
    ];

    triggers.forEach(t => {
      const btn = document.getElementById(t.trigger);
      if (btn) {
        btn.addEventListener("click", () => this.openDrawer(t.drawer, t.backdrop));
      }

      // Close handlers
      const closeBtn = document.getElementById(t.drawer.replace("-drawer", "-close").replace("-modal", "-close").replace("-menu-drawer", "-menu-close"));
      if (closeBtn) {
        closeBtn.addEventListener("click", () => this.closeDrawer(t.drawer, t.backdrop));
      }

      const backdrop = document.getElementById(t.backdrop);
      if (backdrop) {
        backdrop.addEventListener("click", () => this.closeDrawer(t.drawer, t.backdrop));
      }
    });

    // Theme selector click triggers
    document.querySelectorAll(".theme-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const theme = btn.getAttribute("data-theme");
        STATE.setTheme(theme);
        
        // Highlight active btn
        document.querySelectorAll(".theme-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    // Coupon Apply Action
    const couponBtn = document.getElementById("apply-coupon-btn");
    if (couponBtn) {
      couponBtn.addEventListener("click", () => {
        const input = document.getElementById("coupon-input");
        if (input && input.value) {
          if (STATE.applyCoupon(input.value)) {
            input.value = "";
          }
        }
      });
    }

    const removeCouponBtn = document.getElementById("remove-coupon-btn");
    if (removeCouponBtn) {
      removeCouponBtn.addEventListener("click", () => STATE.removeCoupon());
    }

    // Checkout Simulation
    const checkoutBtn = document.getElementById("checkout-btn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        if (STATE.cart.length === 0) {
          STATE.showToast("Your cart is empty.", "warning");
          return;
        }
        STATE.showToast("Simulating Checkout Secure Gateway...", "success");
        setTimeout(() => {
          STATE.showToast("Payment Successful! Thank you for purchasing from ABC Textile.", "success");
          STATE.clearCart();
          this.closeDrawer("cart-drawer", "cart-backdrop");
        }, 1500);
      });
    }
  },

  openDrawer(drawerId, backdropId) {
    const d = document.getElementById(drawerId);
    const b = document.getElementById(backdropId);
    if (d) d.classList.add("open");
    if (d && drawerId === "compare-modal") d.classList.add("show");
    if (b) b.classList.add("show");
  },

  closeDrawer(drawerId, backdropId) {
    const d = document.getElementById(drawerId);
    const b = document.getElementById(backdropId);
    if (d) d.classList.remove("open");
    if (d && drawerId === "compare-modal") d.classList.remove("show");
    if (b) b.classList.remove("show");
  },

  // --- LIVE SEARCH OVERLAY ---
  setupLiveSearch() {
    const input = document.getElementById("search-input-field");
    const container = document.getElementById("search-results-list");
    if (!input || !container) return;

    input.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      container.innerHTML = "";

      if (query.length < 2) return;

      const filtered = PRODUCTS.filter(p => 
        p.title.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query) || 
        p.type.toLowerCase().includes(query)
      );

      if (filtered.length === 0) {
        container.innerHTML = `<p style="font-size:0.85rem; color:var(--text-muted);">No products match your search.</p>`;
        return;
      }

      filtered.forEach(p => {
        const item = document.createElement("div");
        item.style.display = "flex";
        item.style.gap = "12px";
        item.style.cursor = "pointer";
        item.style.padding = "8px";
        item.style.borderRadius = "8px";
        item.style.border = "1px solid var(--border-color)";
        item.style.background = "rgba(255, 255, 255, 0.01)";
        item.addEventListener("click", () => {
          window.location.hash = `#/product/${p.id}`;
          this.closeDrawer("search-drawer", "search-backdrop");
          input.value = "";
        });

        item.innerHTML = `
          <img src="${p.images[0]}" alt="${p.title}" style="width: 50px; height: 60px; object-fit:cover; border-radius:4px;">
          <div style="display:flex; flex-direction:column; justify-content:center; gap:4px;">
            <span style="font-size: 0.8rem; font-weight:700; color:var(--accent); text-transform:uppercase; letter-spacing:1px;">${p.brand}</span>
            <span style="font-size: 0.9rem; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:280px;">${p.title}</span>
            <span style="font-size: 0.85rem; font-weight:600;">₹${p.discountPrice.toLocaleString('en-IN')}</span>
          </div>
        `;
        container.appendChild(item);
      });
    });
  },

  // --- SYNC UI STATE WITH DRAWERS & ACTION COUNTS ---
  syncUI() {
    // 1. Update counts in Navbar
    const cartCountEl = document.getElementById("cart-count");
    const wishlistCountEl = document.getElementById("wishlist-count");
    const compareCountEl = document.getElementById("compare-count");

    if (cartCountEl) cartCountEl.textContent = STATE.cart.reduce((sum, item) => sum + item.quantity, 0);
    if (wishlistCountEl) wishlistCountEl.textContent = STATE.wishlist.length;
    if (compareCountEl) compareCountEl.textContent = STATE.compareList.length;

    // 2. Render Cart Drawer
    this.renderCartDrawerList();

    // 3. Render Wishlist Drawer
    this.renderWishlistDrawerList();

    // 4. Render Compare Modal
    this.renderCompareTable();
    
    // 5. Update Theme Selector highlighted button
    const activeTheme = STATE.theme;
    document.querySelectorAll(".theme-btn").forEach(btn => {
      if (btn.getAttribute("data-theme") === activeTheme) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  },

  renderCartDrawerList() {
    const container = document.getElementById("cart-items-container");
    if (!container) return;

    container.innerHTML = "";

    if (STATE.cart.length === 0) {
      container.innerHTML = `
        <div style="text-align:center; padding: 40px 0; color:var(--text-muted);">
          <i class="fas fa-shopping-bag" style="font-size: 2.5rem; margin-bottom: 15px; color:var(--border-color);"></i>
          <p style="font-size:0.9rem;">Your shopping cart is currently empty.</p>
        </div>
      `;
      // Update financial UI values
      document.getElementById("cart-subtotal").textContent = "₹0";
      document.getElementById("cart-tax").textContent = "₹0";
      document.getElementById("cart-shipping").textContent = "₹0";
      document.getElementById("cart-total").textContent = "₹0";
      document.getElementById("cart-coupon-row").style.display = "none";
      return;
    }

    STATE.cart.forEach(item => {
      const p = PRODUCTS.find(prod => prod.id === item.id);
      if (!p) return;

      const cartItem = document.createElement("div");
      cartItem.style.display = "flex";
      cartItem.style.gap = "15px";
      cartItem.style.paddingBottom = "15px";
      cartItem.style.borderBottom = "1px solid var(--border-color)";

      cartItem.innerHTML = `
        <img src="${p.images[0]}" alt="${p.title}" style="width: 70px; height: 90px; object-fit: cover; border-radius: 8px; border:1px solid var(--border-color);">
        <div style="flex: 1; display:flex; flex-direction:column; gap:4px;">
          <h4 style="font-size: 0.9rem; font-weight: 600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:200px;">${p.title}</h4>
          <span style="font-size: 0.75rem; color: var(--text-secondary);">Size: ${item.size} | Color: ${item.color}</span>
          <span style="font-size: 0.9rem; font-weight: 700; color: var(--accent);">₹${p.discountPrice.toLocaleString('en-IN')}</span>
          
          <div style="display:flex; align-items:center; justify-content:space-between; margin-top:8px;">
            <div class="qty-selector" style="height:32px;">
              <button class="qty-btn" style="width:28px;" onclick="STATE.updateCartQuantity('${p.id}', '${item.size}', '${item.color}', ${item.quantity - 1})">-</button>
              <div style="width: 25px; text-align:center; font-size:0.8rem; font-weight:600;">${item.quantity}</div>
              <button class="qty-btn" style="width:28px;" onclick="STATE.updateCartQuantity('${p.id}', '${item.size}', '${item.color}', ${item.quantity + 1})">+</button>
            </div>
            
            <button onclick="STATE.removeFromCart('${p.id}', '${item.size}', '${item.color}')" style="color:var(--text-muted); font-size:0.85rem;" title="Remove Item"><i class="fas fa-trash-alt"></i></button>
          </div>
        </div>
      `;
      container.appendChild(cartItem);
    });

    // Update Totals details
    document.getElementById("cart-subtotal").textContent = `₹${STATE.getCartSubtotal().toLocaleString('en-IN')}`;
    document.getElementById("cart-tax").textContent = `₹${STATE.getTaxAmount().toLocaleString('en-IN')}`;
    document.getElementById("cart-shipping").textContent = STATE.getShippingFee() === 0 ? "FREE" : `₹${STATE.getShippingFee()}`;
    document.getElementById("cart-total").textContent = `₹${STATE.getCartTotal().toLocaleString('en-IN')}`;
    
    // Coupon display
    const couponRow = document.getElementById("cart-coupon-row");
    if (STATE.activeCoupon) {
      couponRow.style.display = "flex";
      document.getElementById("active-coupon-code").textContent = STATE.activeCoupon.code;
      document.getElementById("cart-discount-val").textContent = STATE.getDiscountAmount().toLocaleString('en-IN');
    } else {
      couponRow.style.display = "none";
    }
  },

  renderWishlistDrawerList() {
    const container = document.getElementById("wishlist-items-container");
    if (!container) return;

    container.innerHTML = "";

    if (STATE.wishlist.length === 0) {
      container.innerHTML = `
        <div style="text-align:center; padding:40px 0; color:var(--text-muted);">
          <i class="fas fa-heart" style="font-size:2.5rem; margin-bottom:15px; color:var(--border-color);"></i>
          <p style="font-size:0.9rem;">Your wishlist is currently empty.</p>
        </div>
      `;
      return;
    }

    STATE.wishlist.forEach(id => {
      const p = PRODUCTS.find(prod => prod.id === id);
      if (!p) return;

      const item = document.createElement("div");
      item.style.display = "flex";
      item.style.gap = "15px";
      item.style.paddingBottom = "15px";
      item.style.borderBottom = "1px solid var(--border-color)";
      item.style.marginBottom = "15px";

      item.innerHTML = `
        <img src="${p.images[0]}" alt="${p.title}" style="width: 60px; height: 80px; object-fit: cover; border-radius: 8px; border:1px solid var(--border-color);">
        <div style="flex:1; display:flex; flex-direction:column; gap:4px;">
          <h4 style="font-size:0.85rem; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:180px;">${p.title}</h4>
          <span style="font-size:0.85rem; font-weight:700; color:var(--accent);">₹${p.discountPrice.toLocaleString('en-IN')}</span>
          <div style="display:flex; gap:10px; margin-top:8px;">
            <button class="btn btn-primary" style="padding:6px 12px; font-size:0.7rem;" onclick="STATE.addToCart('${p.id}', 1, '${p.sizes[0]}'); STATE.toggleWishlist('${p.id}')">Add To Cart</button>
            <button onclick="STATE.toggleWishlist('${p.id}')" style="color:var(--text-muted); font-size:0.8rem;"><i class="fas fa-trash-alt"></i></button>
          </div>
        </div>
      `;
      container.appendChild(item);
    });
  },

  renderCompareTable() {
    const table = document.getElementById("compare-table-content");
    if (!table) return;

    table.innerHTML = "";

    if (STATE.compareList.length === 0) {
      table.innerHTML = `
        <tr>
          <td style="text-align:center; padding: 40px 0; color:var(--text-muted);">
            No products selected for comparison. Add items using the comparison icon on cards.
          </td>
        </tr>
      `;
      return;
    }

    const items = STATE.compareList.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

    // Build comparison keys rows
    let rowsHTML = "";

    // Main header image
    rowsHTML += `
      <tr>
        <th>Product</th>
        ${items.map(p => `
          <td style="text-align:center; position:relative;">
            <button onclick="STATE.toggleCompare('${p.id}')" style="position:absolute; top:5px; right:5px; color:#e74c3c;"><i class="fas fa-times"></i></button>
            <img src="${p.images[0]}" alt="${p.title}" class="compare-img">
            <h4 style="margin-top:10px; font-size:0.9rem; font-family:var(--font-accent);">${p.title}</h4>
          </td>
        `).join("")}
      </tr>
    `;

    // Brand
    rowsHTML += `
      <tr>
        <th>Brand</th>
        ${items.map(p => `<td>${p.brand}</td>`).join("")}
      </tr>
    `;

    // Rating
    rowsHTML += `
      <tr>
        <th>Rating</th>
        ${items.map(p => `
          <td>
            <span style="color:#f1c40f;"><i class="fas fa-star"></i> ${p.rating}</span> (${p.reviewsCount} reviews)
          </td>
        `).join("")}
      </tr>
    `;

    // Price
    rowsHTML += `
      <tr>
        <th>Discount Price</th>
        ${items.map(p => `<td style="font-weight:700; color:var(--accent);">₹${p.discountPrice.toLocaleString('en-IN')}</td>`).join("")}
      </tr>
    `;

    // Material
    rowsHTML += `
      <tr>
        <th>Material</th>
        ${items.map(p => `<td>${p.material}</td>`).join("")}
      </tr>
    `;

    // Sleeve
    rowsHTML += `
      <tr>
        <th>Sleeve Style</th>
        ${items.map(p => `<td>${p.sleeveType}</td>`).join("")}
      </tr>
    `;

    // Stock Status
    rowsHTML += `
      <tr>
        <th>Availability</th>
        ${items.map(p => `
          <td style="font-weight:600; color: ${p.stockStatus === 'In Stock' ? '#2ecc71' : '#e74c3c'}">${p.stockStatus}</td>
        `).join("")}
      </tr>
    `;

    // Action Adding
    rowsHTML += `
      <tr>
        <th>Action</th>
        ${items.map(p => `
          <td>
            <button class="btn btn-primary" style="padding:10px 15px; font-size:0.75rem; width:100%;" onclick="STATE.addToCart('${p.id}', 1, '${p.sizes[0]}')">Add to Cart</button>
          </td>
        `).join("")}
      </tr>
    `;

    table.innerHTML = rowsHTML;
  },

  // --- COLLECTION FILTERING CONTROLLER ---
  initCollectionPage(category) {
    // Reset active filters
    this.activeFilters = {
      search: "",
      types: [],
      brands: [],
      sizes: [],
      colors: [],
      maxPrice: 30000,
      availability: []
    };

    // Render original complete list
    this.applyActiveFilters(category);

    // Setup input listeners on collection sidebar
    const colSearch = document.getElementById("col-search");
    if (colSearch) {
      colSearch.addEventListener("input", (e) => {
        this.activeFilters.search = e.target.value.toLowerCase().trim();
        this.applyActiveFilters(category);
      });
    }

    // Type checks
    document.querySelectorAll(".type-filter").forEach(cb => {
      cb.addEventListener("change", () => {
        if (cb.checked) {
          this.activeFilters.types.push(cb.value);
        } else {
          this.activeFilters.types = this.activeFilters.types.filter(t => t !== cb.value);
        }
        this.applyActiveFilters(category);
      });
    });

    // Brand checks
    document.querySelectorAll(".brand-filter").forEach(cb => {
      cb.addEventListener("change", () => {
        if (cb.checked) {
          this.activeFilters.brands.push(cb.value);
        } else {
          this.activeFilters.brands = this.activeFilters.brands.filter(b => b !== cb.value);
        }
        this.applyActiveFilters(category);
      });
    });

    // Color Swatches
    document.querySelectorAll(".color-filter").forEach(swatch => {
      swatch.addEventListener("click", () => {
        const colorName = swatch.getAttribute("data-color");
        const idx = this.activeFilters.colors.indexOf(colorName);
        if (idx > -1) {
          this.activeFilters.colors.splice(idx, 1);
          swatch.classList.remove("active");
        } else {
          this.activeFilters.colors.push(colorName);
          swatch.classList.add("active");
        }
        this.applyActiveFilters(category);
      });
    });

    // Size Buttons
    document.querySelectorAll(".filter-size").forEach(btn => {
      btn.addEventListener("click", () => {
        const sz = btn.getAttribute("data-size");
        const idx = this.activeFilters.sizes.indexOf(sz);
        if (idx > -1) {
          this.activeFilters.sizes.splice(idx, 1);
          btn.classList.remove("active");
        } else {
          this.activeFilters.sizes.push(sz);
          btn.classList.add("active");
        }
        this.applyActiveFilters(category);
      });
    });

    // Price Slider
    const slider = document.getElementById("price-slider");
    const sliderLabel = document.getElementById("price-slider-label");
    if (slider && sliderLabel) {
      slider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value);
        this.activeFilters.maxPrice = val;
        sliderLabel.textContent = `₹${val.toLocaleString('en-IN')}`;
        this.applyActiveFilters(category);
      });
    }

    // Availability Checks
    document.querySelectorAll(".availability-filter").forEach(cb => {
      cb.addEventListener("change", () => {
        if (cb.checked) {
          this.activeFilters.availability.push(cb.value);
        } else {
          this.activeFilters.availability = this.activeFilters.availability.filter(a => a !== cb.value);
        }
        this.applyActiveFilters(category);
      });
    });

    // Sort Selector
    const sorter = document.getElementById("sort-select");
    if (sorter) {
      sorter.addEventListener("change", () => {
        this.applyActiveFilters(category);
      });
    }

    // Clear Button
    const clearBtn = document.getElementById("clear-filters-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        this.initCollectionPage(category);
      });
    }
  },

  applyActiveFilters(category) {
    let list = PRODUCTS.filter(p => p.category === category);

    // Search query
    if (this.activeFilters.search) {
      list = list.filter(p => 
        p.title.toLowerCase().includes(this.activeFilters.search) || 
        p.brand.toLowerCase().includes(this.activeFilters.search)
      );
    }

    // Category types
    if (this.activeFilters.types.length > 0) {
      list = list.filter(p => this.activeFilters.types.includes(p.type));
    }

    // Brands
    if (this.activeFilters.brands.length > 0) {
      list = list.filter(p => this.activeFilters.brands.includes(p.brand));
    }

    // Sizes
    if (this.activeFilters.sizes.length > 0) {
      list = list.filter(p => p.sizes.some(sz => this.activeFilters.sizes.includes(sz)));
    }

    // Colors
    if (this.activeFilters.colors.length > 0) {
      list = list.filter(p => p.colors.some(c => this.activeFilters.colors.includes(c.name)));
    }

    // Max Price
    list = list.filter(p => p.discountPrice <= this.activeFilters.maxPrice);

    // Availability
    if (this.activeFilters.availability.length > 0) {
      list = list.filter(p => this.activeFilters.availability.includes(p.stockStatus));
    }

    // Sorting
    const sorter = document.getElementById("sort-select");
    const sortVal = sorter ? sorter.value : "recommended";

    if (sortVal === "price-asc") {
      list.sort((a, b) => a.discountPrice - b.discountPrice);
    } else if (sortVal === "price-desc") {
      list.sort((a, b) => b.discountPrice - a.discountPrice);
    } else if (sortVal === "rating-desc") {
      list.sort((a, b) => b.rating - a.rating);
    }

    // Render grid
    const grid = document.getElementById("collection-products-grid");
    const countEl = document.getElementById("displayed-products-count");
    
    if (countEl) countEl.textContent = list.length;
    if (!grid) return;

    if (list.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align:center; padding:80px 0; color:var(--text-muted);">
          <i class="fas fa-search" style="font-size:3rem; margin-bottom:20px;"></i>
          <h3>No products found</h3>
          <p>Try widening your price range or adjusting active filter selectors.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map(p => VIEWS.renderProductCard(p)).join("");
  },

  // --- PRODUCT DETAILED ZOOM EFFECT ---
  initDetailPage(productId) {
    const zoomContainer = document.getElementById("zoom-container");
    const viewImg = document.getElementById("detail-main-img-view");
    if (!zoomContainer || !viewImg) return;

    zoomContainer.addEventListener("mousemove", (e) => {
      const rect = zoomContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const pctX = (x / rect.width) * 100;
      const pctY = (y / rect.height) * 100;

      viewImg.style.transformOrigin = `${pctX}% ${pctY}%`;
      viewImg.style.transform = "scale(1.8)";
    });

    zoomContainer.addEventListener("mouseleave", () => {
      viewImg.style.transform = "scale(1)";
      viewImg.style.transformOrigin = "center center";
    });
  },

  // --- HOME PAGE PARTICLE CREATOR ---
  setupHomeAnimations() {
    const container = document.getElementById("hero-particles-container");
    if (!container) return;

    container.innerHTML = "";
    const pCount = 20;

    for (let i = 0; i < pCount; i++) {
      const p = document.createElement("div");
      p.className = "hero-particle";
      p.style.top = `${Math.random() * 100}%`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDelay = `${Math.random() * 10}s`;
      p.style.animationDuration = `${10 + Math.random() * 15}s`;
      p.style.width = p.style.height = `${2 + Math.random() * 6}px`;
      container.appendChild(p);
    }
  },

  // --- STATS NUMBERS TICKER ON ABOUT ---
  setupAboutCounters() {
    const counters = document.querySelectorAll(".stat-number");
    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-target"));
          const duration = 2000; // 2 seconds
          const stepTime = 30;
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              clearInterval(timer);
              el.textContent = target.toLocaleString('en-IN') + "+";
            } else {
              el.textContent = Math.floor(current).toLocaleString('en-IN') + "+";
            }
          }, stepTime);

          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  },

  // --- HEADER SCROLL ACTION ---
  setupGlobalEvents() {
    const header = document.getElementById("main-header");
    const backToTop = document.getElementById("back-to-top");
    let lastScroll = 0;

    window.addEventListener("scroll", () => {
      const currentScroll = window.scrollY;
      
      // Scrolled styling
      if (currentScroll > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }

      // Hide / Show on scroll
      if (currentScroll > 200) {
        if (currentScroll > lastScroll) {
          header.classList.add("hide"); // scroll down hide
        } else {
          header.classList.remove("hide"); // scroll up show
        }
        backToTop.classList.add("show");
      } else {
        header.classList.remove("hide");
        backToTop.classList.remove("show");
      }
      
      lastScroll = currentScroll;
    });

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  },

  setupNewsletter() {
    const form = document.getElementById("newsletter-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector("input");
        if (input && input.value) {
          STATE.showToast(`Subscribed! We sent a welcome offer to ${input.value}.`, "success");
          input.value = "";
        }
      });
    }
  }
};

// Initialize Application when DOM ready
document.addEventListener("DOMContentLoaded", () => {
  APP.init();
});
