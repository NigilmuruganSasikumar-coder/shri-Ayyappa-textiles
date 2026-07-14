const STATE = {
  cart: [],
  wishlist: [],
  compareList: [],
  theme: "luxury-black-gold",
  recentlyViewed: [],
  activeCoupon: null,
  availableCoupons: {
    "WELCOME10": { type: "percent", value: 10, minSpend: 1000 },
    "BANGALORE20": { type: "percent", value: 20, minSpend: 5000 },
    "ABCFREE": { type: "flat", value: 500, minSpend: 3000 } // discount or free shipping
  },

  init() {
    // Load from local storage
    try {
      this.cart = JSON.parse(localStorage.getItem("abc_cart")) || [];
      this.wishlist = JSON.parse(localStorage.getItem("abc_wishlist")) || [];
      this.compareList = JSON.parse(localStorage.getItem("abc_compare")) || [];
      this.recentlyViewed = JSON.parse(localStorage.getItem("abc_recent")) || [];
      this.theme = localStorage.getItem("abc_theme") || "luxury-black-gold";
      this.activeCoupon = JSON.parse(localStorage.getItem("abc_coupon")) || null;
    } catch (e) {
      console.error("Failed to parse LocalStorage state", e);
    }
    
    this.applyTheme(this.theme);
  },

  save() {
    localStorage.setItem("abc_cart", JSON.stringify(this.cart));
    localStorage.setItem("abc_wishlist", JSON.stringify(this.wishlist));
    localStorage.setItem("abc_compare", JSON.stringify(this.compareList));
    localStorage.setItem("abc_recent", JSON.stringify(this.recentlyViewed));
    localStorage.setItem("abc_theme", this.theme);
    localStorage.setItem("abc_coupon", JSON.stringify(this.activeCoupon));
    
    // Dispatch global event for reactive UI rendering
    document.dispatchEvent(new CustomEvent("statechange", { detail: this }));
  },

  // --- CART ACTIONS ---
  addToCart(productId, quantity = 1, size = "M", color = "") {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return false;

    // Check if item with same size and color already in cart
    const existing = this.cart.find(
      item => item.id === productId && item.size === size && item.color === color
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      this.cart.push({
        id: productId,
        quantity,
        size,
        color: color || (product.colors.length > 0 ? product.colors[0].name : "")
      });
    }

    this.save();
    this.showToast(`Added ${product.title} to Shopping Cart!`, "success");
    return true;
  },

  removeFromCart(productId, size, color) {
    this.cart = this.cart.filter(
      item => !(item.id === productId && item.size === size && item.color === color)
    );
    this.save();
    this.showToast("Item removed from Cart", "info");
  },

  updateCartQuantity(productId, size, color, quantity) {
    const item = this.cart.find(
      item => item.id === productId && item.size === size && item.color === color
    );
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.save();
    }
  },

  clearCart() {
    this.cart = [];
    this.activeCoupon = null;
    this.save();
  },

  // --- WISHLIST ACTIONS ---
  toggleWishlist(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const index = this.wishlist.indexOf(productId);
    if (index > -1) {
      this.wishlist.splice(index, 1);
      this.showToast(`Removed from Wishlist`, "info");
    } else {
      this.wishlist.push(productId);
      this.showToast(`Added ${product.title} to Wishlist!`, "heart");
    }
    this.save();
  },

  isInWishlist(productId) {
    return this.wishlist.includes(productId);
  },

  // --- COMPARE ACTIONS ---
  toggleCompare(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const index = this.compareList.indexOf(productId);
    if (index > -1) {
      this.compareList.splice(index, 1);
      this.showToast("Removed from Comparison List", "info");
    } else {
      if (this.compareList.length >= 3) {
        this.showToast("You can compare up to 3 products only.", "warning");
        return;
      }
      this.compareList.push(productId);
      this.showToast(`Added ${product.title} to Comparison List`, "success");
    }
    this.save();
  },

  isInCompare(productId) {
    return this.compareList.includes(productId);
  },

  // --- RECENTLY VIEWED ---
  addToRecentlyViewed(productId) {
    this.recentlyViewed = this.recentlyViewed.filter(id => id !== productId);
    this.recentlyViewed.unshift(productId);
    if (this.recentlyViewed.length > 5) {
      this.recentlyViewed.pop();
    }
    this.save();
  },

  // --- THEME ---
  setTheme(themeName) {
    this.theme = themeName;
    this.applyTheme(themeName);
    this.save();
    this.showToast(`Theme changed to ${themeName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}`, "success");
  },

  applyTheme(themeName) {
    // Remove all old theme classes
    document.body.className = document.body.className
      .split(" ")
      .filter(c => !c.endsWith("-theme") && c !== "")
      .join(" ");

    // Add selected theme class
    document.body.classList.add(`${themeName}-theme`);
    
    // Add data-theme attribute
    document.documentElement.setAttribute("data-theme", themeName);
  },

  // --- COUPONS ---
  applyCoupon(code) {
    const cleanCode = code.trim().toUpperCase();
    const coupon = this.availableCoupons[cleanCode];
    if (!coupon) {
      this.showToast("Invalid promo code.", "error");
      return false;
    }

    const subtotal = this.getCartSubtotal();
    if (subtotal < coupon.minSpend) {
      this.showToast(`Minimum spend of ₹${coupon.minSpend} required for this coupon.`, "warning");
      return false;
    }

    this.activeCoupon = {
      code: cleanCode,
      ...coupon
    };
    this.save();
    this.showToast(`Coupon '${cleanCode}' applied successfully!`, "success");
    return true;
  },

  removeCoupon() {
    this.activeCoupon = null;
    this.save();
    this.showToast("Coupon removed", "info");
  },

  // --- FINANCIAL CALCULATIONS ---
  getCartSubtotal() {
    return this.cart.reduce((sum, item) => {
      const p = PRODUCTS.find(prod => prod.id === item.id);
      return sum + (p ? p.discountPrice * item.quantity : 0);
    }, 0);
  },

  getDiscountAmount() {
    if (!this.activeCoupon) return 0;
    const subtotal = this.getCartSubtotal();
    if (this.activeCoupon.type === "percent") {
      return (subtotal * this.activeCoupon.value) / 100;
    } else if (this.activeCoupon.type === "flat") {
      return this.activeCoupon.value;
    }
    return 0;
  },

  getTaxAmount() {
    // 5% GST on apparel and textiles
    return Math.round((this.getCartSubtotal() - this.getDiscountAmount()) * 0.05);
  },

  getShippingFee() {
    const subtotal = this.getCartSubtotal();
    if (subtotal === 0) return 0;
    if (subtotal > 5000 || (this.activeCoupon && this.activeCoupon.code === "ABCFREE")) {
      return 0; // Free shipping over 5000 or with free shipping coupon
    }
    return 150; // Flat 150 shipping fee
  },

  getCartTotal() {
    const subtotal = this.getCartSubtotal();
    if (subtotal === 0) return 0;
    const discount = this.getDiscountAmount();
    const tax = this.getTaxAmount();
    const shipping = this.getShippingFee();
    return subtotal - discount + tax + shipping;
  },

  // --- TOAST NOTIFICATIONS ---
  showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let iconClass = "fa-info-circle";
    if (type === "success") iconClass = "fa-check-circle";
    if (type === "warning") iconClass = "fa-exclamation-triangle";
    if (type === "error") iconClass = "fa-times-circle";
    if (type === "heart") iconClass = "fa-heart";

    toast.innerHTML = `
      <i class="fas ${iconClass} toast-icon"></i>
      <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    // Animate in
    setTimeout(() => toast.classList.add("show"), 10);

    // Remove toast
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }
};
