const PRODUCTS = [
  // --- WOMEN'S COLLECTION ---
  {
    id: "w-1",
    category: "women",
    type: "saree",
    title: "Varanasi Pure Silk Kanjeevaram Saree",
    brand: "Heritage Silk",
    rating: 4.9,
    reviewsCount: 128,
    originalPrice: 18500,
    discountPrice: 14800,
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["One Size"],
    colors: [
      { name: "Royal Gold Red", hex: "#b22222" },
      { name: "Emerald Green", hex: "#004b49" }
    ],
    material: "Pure Mulberry Silk & Zari",
    sleeveType: "N/A",
    stockStatus: "In Stock",
    description: "Handwoven by master artisans in Bangalore, this Kanjeevaram masterpiece features 100% pure mulberry silk and authentic gold-plated silver zari thread. Perfect for weddings and grand festive celebrations.",
    features: [
      "Authentic handloom silk certification mark",
      "Rich pallu with intricate peacock and floral motifs",
      "Includes 80cm unstitched pure silk blouse material",
      "Dry clean only"
    ],
    specs: {
      "Saree Length": "5.5 Meters",
      "Blouse Length": "0.8 Meters",
      "Weave Type": "Kanjeevaram Handloom",
      "Zari Type": "Pure Silver & Gold Zari",
      "Origin": "Bangalore, India"
    },
    reviewsList: [
      { user: "Priya R.", rating: 5, comment: "Absolutely breathtaking! The weight of the silk is amazing and the zari shine is real silver. Worth every rupee.", date: "2026-06-12" },
      { user: "Meera Nair", rating: 5, comment: "Exceptional quality. Prompt delivery in a gorgeous velvet casket box. High-end packaging.", date: "2026-07-02" }
    ]
  },
  {
    id: "w-2",
    category: "women",
    type: "kurti",
    title: "Chanderi Silk Floral Anarkali Kurta Set",
    brand: "Bangalore Weaves",
    rating: 4.7,
    reviewsCount: 84,
    originalPrice: 5999,
    discountPrice: 4199,
    badge: "Trending",
    images: [
      "https://images.unsplash.com/photo-1609357518652-6cf0416f0cbe?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Blush Pink", hex: "#ffc0cb" },
      { name: "Mint Green", hex: "#98ff98" }
    ],
    material: "Chanderi Silk Blend",
    sleeveType: "3/4 Sleeve",
    stockStatus: "Low Stock",
    description: "Flowy, elegant, and timeless. This Chanderi Anarkali features a hand-painted floral pattern, detailed gold gota-patti border, and is accompanied by comfortable cotton pants and a sheer organza dupatta.",
    features: [
      "Intricate hand-done gota patti embroidery on the neckline",
      "Sheer organza dupatta with scalloped edges",
      "Breathable cotton lining for ultimate comfort",
      "Flattering flared silhouette"
    ],
    specs: {
      "Top Length": "48 inches",
      "Bottom Type": "Trousers",
      "Neckline": "Round Neck",
      "Embroidery": "Gota Patti Work",
      "Occasion": "Festive / Semi-Formal"
    },
    reviewsList: [
      { user: "Ananya S.", rating: 5, comment: "Beautiful fit and fabric. Got so many compliments at a family dinner.", date: "2026-05-20" }
    ]
  },
  {
    id: "w-3",
    category: "women",
    type: "dresses",
    title: "Luxury Satin Slip Maxi Dress",
    brand: "ABC Luxury",
    rating: 4.8,
    reviewsCount: 65,
    originalPrice: 8499,
    discountPrice: 5999,
    badge: "New Arrival",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Emerald Green", hex: "#004b49" },
      { name: "Champagne Gold", hex: "#f1e5ac" },
      { name: "Midnight Black", hex: "#111111" }
    ],
    material: "Premium Italian Satin",
    sleeveType: "Sleeveless",
    stockStatus: "In Stock",
    description: "A gorgeous, fluid Italian satin slip dress featuring an elegant cowl neck, delicate adjustable criss-cross back straps, and a sultry thigh-high slit. Glides elegantly with every movement.",
    features: [
      "Lined cowl neck detail",
      "Sensual low back with adjustable ties",
      "Double-lined bodice for support",
      "High side split for ease of movement"
    ],
    specs: {
      "Length": "Maxi (58 inches)",
      "Fit": "Slim / Drape Fit",
      "Closure": "Back Tie-up",
      "Fabric Care": "Hand wash cold or dry clean"
    },
    reviewsList: [
      { user: "Sarah M.", rating: 5, comment: "This dress fits like a glove. The Italian satin feels so expensive!", date: "2026-06-30" }
    ]
  },
  {
    id: "w-4",
    category: "women",
    type: "handbags",
    title: "Saffiano Leather Gold-Clasp Tote",
    brand: "ABC Luxury",
    rating: 4.6,
    reviewsCount: 42,
    originalPrice: 12500,
    discountPrice: 9900,
    badge: "New Arrival",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["One Size"],
    colors: [
      { name: "Tan Brown", hex: "#8b5a2b" },
      { name: "Noir Black", hex: "#050505" }
    ],
    material: "Saffiano Full-Grain Leather",
    sleeveType: "N/A",
    stockStatus: "In Stock",
    description: "Structured handbag crafted from scratch-resistant Saffiano leather. Designed in our Bangalore studio, it features gold-plated hardware, a spacious main compartment, and a sleek modern silhouette.",
    features: [
      "Signature custom gold-plated turn lock",
      "Protective metal feet at the bottom",
      "Removable and adjustable shoulder strap",
      "Interior zip pockets and phone sleeves"
    ],
    specs: {
      "Dimensions": "12\" W x 9\" H x 5\" D",
      "Hardware": "18K Gold Plated Brass",
      "Leather Type": "100% Genuine Cow Leather",
      "Weight": "0.8 kg"
    },
    reviewsList: [
      { user: "Deepika P.", rating: 4.8, comment: "Extremely spacious and matches all my formal dresses. Quality of leather is superb.", date: "2026-06-15" }
    ]
  },
  {
    id: "w-5",
    category: "women",
    type: "ethnic wear",
    title: "Handcrafted Chikankari Organza Lehenga Set",
    brand: "Heritage Silk",
    rating: 5.0,
    reviewsCount: 37,
    originalPrice: 28000,
    discountPrice: 24500,
    badge: "Limited Offer",
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["M", "L", "XL"],
    colors: [
      { name: "Ivory White", hex: "#fffff0" },
      { name: "Lavender Purple", hex: "#e6e6fa" }
    ],
    material: "Premium Silk Organza",
    sleeveType: "Full Sleeve",
    stockStatus: "Low Stock",
    description: "A vision in white and gold. Handcrafted Chikankari embroidery on soft lavender silk organza. Embellished with millions of hand-stitched silver Mukaish work accents for a celestial sparkle.",
    features: [
      "Genuine hand chikankari from master clusters",
      "Over 40 hours of artisanal hand-embroidery",
      "Satin inner lining included",
      "Custom tassel details on drawstring waist"
    ],
    specs: {
      "Set Includes": "Lehenga skirt, Blouse fabric, Dupatta",
      "Skirt Flare": "4.5 Meters",
      "Embroidery Thread": "Silk Thread with Mukaish",
      "Care": "Professional Dry Clean Only"
    },
    reviewsList: [
      { user: "Kavya Murthy", rating: 5, comment: "I wore this for my reception and got non-stop inquiries. Staggering craftsmanship!", date: "2026-07-10" }
    ]
  },

  // --- MEN'S COLLECTION ---
  {
    id: "m-1",
    category: "men",
    type: "shirts",
    title: "Tailored Premium Giza Cotton Linen Shirt",
    brand: "Urban Threads",
    rating: 4.8,
    reviewsCount: 145,
    originalPrice: 3499,
    discountPrice: 2499,
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Crisp White", hex: "#ffffff" },
      { name: "Sky Blue", hex: "#87ceeb" },
      { name: "Sage Green", hex: "#bcb88a" }
    ],
    material: "60% Giza Cotton, 40% Belgian Linen",
    sleeveType: "Full Sleeve",
    stockStatus: "In Stock",
    description: "The perfect summer-formal hybrid. Combining the ultra-long fibers of premium Egyptian Giza Cotton with the breathability and relaxed elegance of Belgian linen. Double-stitched for longevity.",
    features: [
      "Semi-spread modern collar",
      "Signature mother-of-pearl buttons",
      "Slightly curved hem for tucked or untucked styling",
      "Pre-washed to avoid shrinkage"
    ],
    specs: {
      "Fit": "Slim Tailored Fit",
      "Weave Type": "Chambray Plain Weave",
      "Collar": "Semi-Cutaway Collar",
      "Cuff": "Single Rounded Cuff"
    },
    reviewsList: [
      { user: "Rahul K.", rating: 5, comment: "Extremely breathable, and it fits perfectly around the shoulders. Will buy the blue one too.", date: "2026-06-25" },
      { user: "Vikram Sen", rating: 4, comment: "Lovely fabric. Needs a good iron, but linen blend is so comfortable.", date: "2026-07-04" }
    ]
  },
  {
    id: "m-2",
    category: "men",
    type: "kurta",
    title: "Hand-Spun Bangalore Khadi Kurta",
    brand: "Heritage Silk",
    rating: 4.7,
    reviewsCount: 92,
    originalPrice: 4299,
    discountPrice: 2999,
    badge: "Trending",
    images: [
      "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["M", "L", "XL", "XXL"],
    colors: [
      { name: "Mustard Gold", hex: "#e1ad01" },
      { name: "Indigo Blue", hex: "#4b0082" }
    ],
    material: "100% Handloom Khadi Cotton",
    sleeveType: "Full Sleeve",
    stockStatus: "In Stock",
    description: "A celebration of local Indian heritage. Hand-spun and hand-woven Khadi cotton kurta, dyed with natural organic vegetable dyes. Features wooden buttons and side pockets.",
    features: [
      "100% organic cotton, skin-friendly",
      "Keeps cool in summer and warm in winter",
      "Two deep side pockets built-in",
      "Handmade loop button detailing"
    ],
    specs: {
      "Fit": "Comfort / Relaxed Fit",
      "Length": "Knee Length",
      "Design": "Solid with subtle woven self-stripes",
      "Dye": "Organic Indigo & Turmeric dyes"
    },
    reviewsList: [
      { user: "Suresh P.", rating: 5, comment: "Very elegant look for festivals. The handspun texture is rustic yet extremely neat.", date: "2026-07-01" }
    ]
  },
  {
    id: "m-3",
    category: "men",
    type: "suits",
    title: "Italian Wool Double-Breasted Luxury Suit",
    brand: "ABC Luxury",
    rating: 4.9,
    reviewsCount: 51,
    originalPrice: 38000,
    discountPrice: 29500,
    badge: "Limited Offer",
    images: [
      "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["40", "42", "44", "46"],
    colors: [
      { name: "Midnight Navy", hex: "#191970" },
      { name: "Charcoal Grey", hex: "#36454f" }
    ],
    material: "Super 120s Italian Merino Wool",
    sleeveType: "Full Sleeve",
    stockStatus: "Low Stock",
    description: "Indulge in pure sartorial luxury. Crafted with Super 120s Italian Merino Wool, featuring structured padded shoulders, peak lapels, a double-breasted 6-button front, and half-canvas construction.",
    features: [
      "Premium half-canvas structure that conforms to your shape",
      "Real horn buttons and functional buttonholes on cuffs",
      "Silky Bemberg inner lining for smooth layering",
      "Includes trouser with adjustable side tabs"
    ],
    specs: {
      "Lapel": "Peak Lapel (4 inches)",
      "Canvas": "Half Canvas",
      "Vents": "Double Rear Vents",
      "Trouser Fit": "Modern Straight Fit"
    },
    reviewsList: [
      { user: "Arjun Verma", rating: 5, comment: "Phenomenal drape and build. Fits like bespoke right out of the box. Tailored shoulders are fantastic.", date: "2026-06-18" }
    ]
  },
  {
    id: "m-4",
    category: "men",
    type: "jeans",
    title: "Japanese Selvedge Raw Denim Jeans",
    brand: "Urban Threads",
    rating: 4.6,
    reviewsCount: 78,
    originalPrice: 9999,
    discountPrice: 6999,
    badge: "Trending",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["30", "32", "34", "36"],
    colors: [
      { name: "Indigo Raw", hex: "#1a2c4e" }
    ],
    material: "14oz Japanese Selvedge Cotton",
    sleeveType: "N/A",
    stockStatus: "In Stock",
    description: "Crafted on vintage shuttle looms in Okayama, Japan, and stitched in Bangalore. This 14oz raw denim is unwashed, allowing it to fade uniquely to your body shape and wear patterns over time.",
    features: [
      "Red line selvedge detail on ID",
      "Heavyweight pocket bags",
      "Custom branded copper rivets",
      "Thick leather patch on back waistband"
    ],
    specs: {
      "Weight": "14 oz / sq yard",
      "Fit": "Slim Straight",
      "Closure": "Button Fly",
      "Wash": "Raw Unwashed (Sanforized)"
    },
    reviewsList: [
      { user: "Rohan D.", rating: 5, comment: "Stiff at first, but molding beautifully after 3 weeks of wear. The red selvedge looks classic when cuffed.", date: "2026-05-15" }
    ]
  },

  // --- KIDS' COLLECTION ---
  {
    id: "k-1",
    category: "kids",
    type: "party wear",
    title: "Mini Royal Banarasi Sherwani Set",
    brand: "Heritage Silk",
    rating: 4.8,
    reviewsCount: 39,
    originalPrice: 4999,
    discountPrice: 3499,
    badge: "Best Seller",
    images: [
      "https://images.unsplash.com/photo-1622295057088-7b120f24a83e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["2-3 Y", "4-5 Y", "6-7 Y", "8-9 Y"],
    colors: [
      { name: "Cream Gold", hex: "#e5d3b3" },
      { name: "Royal Maroon", hex: "#800000" }
    ],
    material: "Art Silk Banarasi Brocade",
    sleeveType: "Full Sleeve",
    stockStatus: "In Stock",
    description: "Drape your little prince in royal luxury. Features a beautiful woven gold Banarasi brocade pattern on sherwani, soft cotton-silk cowl pathani pants, and a matching pocket square.",
    features: [
      "Soft cotton lining inside so it is completely itch-free",
      "Comfortable elasticated waistband on salwar pants",
      "Easy-to-open front Velcro-concealed snaps",
      "Intricate mandarin collar embroidery"
    ],
    specs: {
      "Closure": "Hidden snaps with buttons",
      "Fabric care": "Dry clean recommended",
      "In the Box": "1 Sherwani Jacket, 1 Dhoti/Pathani bottom"
    },
    reviewsList: [
      { user: "Sonal M.", rating: 5, comment: "My son looked so handsome at his uncle's wedding. Soft interior did not cause any irritation.", date: "2026-06-22" }
    ]
  },
  {
    id: "k-2",
    category: "kids",
    type: "girls",
    title: "Pastel Tulle Princess Party Dress",
    brand: "ABC Luxury",
    rating: 4.7,
    reviewsCount: 46,
    originalPrice: 3999,
    discountPrice: 2799,
    badge: "Trending",
    images: [
      "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["3-4 Y", "5-6 Y", "7-8 Y", "9-10 Y"],
    colors: [
      { name: "Peach Sorbet", hex: "#ffdab9" },
      { name: "Unicorn Purple", hex: "#d8b2d1" }
    ],
    material: "Soft Poly Tulle & Cotton Lining",
    sleeveType: "Sleeveless",
    stockStatus: "In Stock",
    description: "Made for spinning and smiling. Multiple layers of cloud-like premium tulle with floating glitter stars, a comfortable silk bodice, and a huge statement bow at the back.",
    features: [
      "100% hypoallergenic cotton lining next to skin",
      "Layered skirt for maximum puffiness",
      "YKK premium invisible back zip",
      "Matching hair-band included for free"
    ],
    specs: {
      "Dress Silhouette": "Ball Gown",
      "Lining": "Super-soft combed cotton",
      "Embellishments": "Glitter stars and sash bow"
    },
    reviewsList: [
      { user: "Nisha J.", rating: 5, comment: "Daughter is in love! She refuses to take it off. Very fluffy and gorgeous.", date: "2026-07-08" }
    ]
  },
  {
    id: "k-3",
    category: "kids",
    type: "baby wear",
    title: "Organic Bamboo Cotton Onesies Set",
    brand: "Cotton Club",
    rating: 4.9,
    reviewsCount: 112,
    originalPrice: 1999,
    discountPrice: 1499,
    badge: "New Arrival",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["0-3 M", "3-6 M", "6-12 M", "12-18 M"],
    colors: [
      { name: "Oatmeal Grey", hex: "#dfdcd6" },
      { name: "Sage Pastel", hex: "#b2beb5" }
    ],
    material: "70% Organic Bamboo, 30% Combed Cotton",
    sleeveType: "Short Sleeve",
    stockStatus: "In Stock",
    description: "The absolute softest fabric for your baby's skin. Naturally antibacterial, moisture-wicking bamboo cotton onesies featuring expandable shoulders and convenient bottom snaps for easy diaper changes.",
    features: [
      "Tagless neck design to prevent scratching",
      "Nickel-free snaps on bottom diaper panels",
      "Stretch fabric that moves with the baby",
      "Eco-friendly organic dyes used"
    ],
    specs: {
      "Set Includes": "Pack of 3 onesies",
      "Certifications": "GOTS Organic Certified",
      "Elasticity": "High Stretch"
    },
    reviewsList: [
      { user: "Aarthi S.", rating: 5, comment: "Unbelievably soft. Best baby onesies I've ever bought. Stays soft even after 20 washes.", date: "2026-07-05" }
    ]
  }
];
