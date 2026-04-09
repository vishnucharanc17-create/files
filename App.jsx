import { useState, useEffect, useCallback } from "react";

// ─── MOCK API (mirrors FastAPI backend exactly) ────────────────────────────
const API_BASE = "http://localhost:8000";

const CATEGORIES = [
  { id: "chairs-stools",         label: "Chairs & Stools",             icon: "🪑", type: "exterior" },
  { id: "sofas-modular",         label: "Sofas & Modular Seating",     icon: "🛋️", type: "exterior" },
  { id: "tables-benches",        label: "Tables, Benches & Poufs",     icon: "🪵", type: "exterior" },
  { id: "sun-loungers",          label: "Sun Loungers & Pavilions",    icon: "☀️", type: "exterior" },
  { id: "umbrellas-accessories", label: "Umbrellas & Accessories",     icon: "☂️", type: "exterior" },
  { id: "interior-chairs",       label: "Interior Chairs & Stools",    icon: "🪑", type: "interior" },
  { id: "interior-sofas",        label: "Interior Sofas & Beds",       icon: "🛋️", type: "interior" },
  { id: "interior-tables",       label: "Interior Tables & Consoles",  icon: "🪵", type: "interior" },
  { id: "workplace",             label: "Workplace",                   icon: "💼", type: "interior" },
  { id: "accessories",           label: "Accessories & Planters",      icon: "🌿", type: "interior" },
];

const PRODUCTS = [
  { id:"ext-001", name:"Riviera Dining Side Chair", category:"chairs-stools", subcategory:"Dining Side Chair", type:"exterior", material:"Aluminium & Rope", colors:["Anthracite","White","Taupe"], price_range:"£££", lead_time:"4–6 weeks", badge:"Bestseller", description:"Lightweight aluminium frame with hand-woven rope seat. Stackable for easy storage. Weather-resistant finish.", features:["Stackable","UV-resistant","Contract grade","Easy clean"] },
  { id:"ext-002", name:"Monaco Dining Armchair", category:"chairs-stools", subcategory:"Dining Armchair", type:"exterior", material:"Aluminium & Teak", colors:["Natural Teak","Charcoal","Sand"], price_range:"£££", lead_time:"4–6 weeks", badge:"New", description:"Elegant armchair combining powder-coated aluminium with FSC-certified teak armrests.", features:["FSC Teak","Stackable","All-weather","Contract grade"] },
  { id:"ext-003", name:"Cabo Lounge Chair", category:"chairs-stools", subcategory:"Lounge Chair", type:"exterior", material:"Wicker & Aluminium", colors:["Natural","Espresso","Slate"], price_range:"££££", lead_time:"6–8 weeks", badge:"", description:"Deep-set lounge chair with premium synthetic wicker over powder-coated aluminium frame.", features:["Deep comfort","All-weather wicker","Cushion included","Modular compatible"] },
  { id:"ext-004", name:"Porto Bar Stool", category:"chairs-stools", subcategory:"Bar Stool", type:"exterior", material:"Stainless Steel", colors:["Brushed Steel","Matte Black","Gold"], price_range:"£££", lead_time:"3–5 weeks", badge:"", description:"Sleek bar stool in marine-grade stainless steel. Perfect for outdoor bars and counters.", features:["Marine-grade steel","Footrest","Adjustable height","Stackable"] },
  { id:"ext-005", name:"Santorini Wing Back", category:"chairs-stools", subcategory:"Wing Back Chair", type:"exterior", material:"Powder-coated Aluminium", colors:["White","Olive","Terracotta"], price_range:"££££", lead_time:"6–8 weeks", badge:"New", description:"Statement wing back for terraces and hotel poolside areas. Dramatic silhouette.", features:["Statement design","All-weather","Cushion included","Contract grade"] },
  { id:"ext-006", name:"Amalfi Stackable Armchair", category:"chairs-stools", subcategory:"Stackable Armchair", type:"exterior", material:"Polypropylene", colors:["White","Anthracite","Olive Green","Terracotta"], price_range:"££", lead_time:"2–3 weeks", badge:"Bestseller", description:"High-quality polypropylene armchair. Stacks up to 8 high. Ideal for hospitality and events.", features:["Stacks x8","UV stable","Dishwasher safe","Contract grade"] },
  { id:"ext-007", name:"Ibiza 3-Seater Sofa", category:"sofas-modular", subcategory:"Sofa", type:"exterior", material:"Aluminium & Sunbrella", colors:["Taupe","Charcoal","Cream"], price_range:"£££££", lead_time:"8–10 weeks", badge:"", description:"Luxury outdoor sofa with marine-grade aluminium frame and Sunbrella fabric cushions.", features:["Sunbrella fabric","Marine-grade frame","Quick-dry cushions","Modular option"] },
  { id:"ext-008", name:"Costa Modular Sofa Set", category:"sofas-modular", subcategory:"Modular & Banquette", type:"exterior", material:"Aluminium & Teak", colors:["Natural Teak","Storm Grey","Linen"], price_range:"£££££", lead_time:"10–12 weeks", badge:"Bespoke", description:"Fully configurable modular outdoor sofa system. Mix and match components for any terrace layout.", features:["Fully modular","Bespoke sizing","Teak accents","FSC certified"] },
  { id:"ext-009", name:"Palma Dining Table", category:"tables-benches", subcategory:"Dining Table", type:"exterior", material:"Teak & Aluminium", colors:["Natural Teak","Charcoal frame"], price_range:"££££", lead_time:"6–8 weeks", badge:"", description:"Generous dining table with FSC-certified solid teak top and powder-coated aluminium base.", features:["Extends to 10 seats","FSC teak top","Aluminium base","All-weather"] },
  { id:"ext-010", name:"Elba Coffee Table", category:"tables-benches", subcategory:"Coffee Tables", type:"exterior", material:"Ceramic & Aluminium", colors:["Marble White","Slate","Lava Black"], price_range:"£££", lead_time:"4–6 weeks", badge:"New", description:"Ceramic-topped coffee table with aluminium frame. Scratch and heat resistant surface.", features:["Ceramic top","Heat resistant","Scratch resistant","Lightweight"] },
  { id:"ext-011", name:"Formentera Bench", category:"tables-benches", subcategory:"Benches & Poufs", type:"exterior", material:"Teak", colors:["Natural Teak","Grey Wash"], price_range:"£££", lead_time:"4–6 weeks", badge:"", description:"Solid FSC-certified teak bench. Weathers beautifully to silver grey.", features:["FSC teak","Ages beautifully","2m length","Contract grade"] },
  { id:"ext-012", name:"Capri Sun Lounger", category:"sun-loungers", subcategory:"Sun Lounger", type:"exterior", material:"Aluminium & Batyline", colors:["White/White","Anthracite/White","Taupe/Taupe"], price_range:"££££", lead_time:"6–8 weeks", badge:"Bestseller", description:"Five-position adjustable sun lounger in powder-coated aluminium with breathable Batyline sling fabric.", features:["5-position back","Batyline sling","Stackable x5","Weatherproof"] },
  { id:"ext-013", name:"Marbella Pavilion", category:"sun-loungers", subcategory:"Pavilion", type:"exterior", material:"Aluminium & Fabric", colors:["White","Anthracite","Champagne"], price_range:"£££££", lead_time:"12–14 weeks", badge:"Bespoke", description:"Freestanding aluminium pavilion with integrated canopy. Custom sizing available.", features:["Freestanding","Custom sizing","Integrated canopy","Wind-rated"] },
  { id:"int-001", name:"Milan Dining Side Chair", category:"interior-chairs", subcategory:"Dining Side Chair", type:"interior", material:"Beech & Fabric", colors:["Natural/Oatmeal","Walnut/Charcoal","Black/Sage"], price_range:"£££", lead_time:"6–8 weeks", badge:"", description:"Classic European dining chair with solid beech frame and upholstered seat and back.", features:["Solid beech","Fabric choice","Stackable","Contract grade"] },
  { id:"int-002", name:"Vienna Lounge Chair", category:"interior-chairs", subcategory:"Lounge Chair", type:"interior", material:"Oak & Boucle", colors:["Natural Oak/Ivory","Walnut/Camel","Black/Forest"], price_range:"££££", lead_time:"8–10 weeks", badge:"New", description:"Sculpted lounge chair with solid oak base and premium boucle upholstery.", features:["Solid oak base","Boucle fabric","Swivel option","Contract grade"] },
  { id:"int-003", name:"Roma Bar Stool", category:"interior-chairs", subcategory:"Bar Stool", type:"interior", material:"Steel & Leather", colors:["Matte Black/Tan","Chrome/Black","Brass/White"], price_range:"£££", lead_time:"4–6 weeks", badge:"Bestseller", description:"Industrial-luxe bar stool with welded steel frame and top-grain leather seat.", features:["Top-grain leather","Counter & bar height","Footrest","Swivel option"] },
  { id:"int-004", name:"Florence Sofa", category:"interior-sofas", subcategory:"Sofa", type:"interior", material:"Solid Oak & Premium Fabric", colors:["Oatmeal","Slate Blue","Forest Green","Charcoal"], price_range:"£££££", lead_time:"10–12 weeks", badge:"", description:"Generous three-seater sofa with solid oak legs and deep-filled cushions.", features:["Deep cushions","Solid oak legs","Fabric library","Modular option"] },
  { id:"int-005", name:"Parma Modular Seating", category:"interior-sofas", subcategory:"Modular & Banquette", type:"interior", material:"Steel frame & Foam", colors:["Custom","Bespoke"], price_range:"£££££", lead_time:"12–16 weeks", badge:"Bespoke", description:"Fully bespoke modular banquette and lounge seating system for hospitality and workplace.", features:["Fully bespoke","Any configuration","COM/COL","Contract grade"] },
  { id:"int-006", name:"Nordic Dining Table", category:"interior-tables", subcategory:"Dining Table", type:"interior", material:"Solid Oak", colors:["Natural Oak","Smoked Oak","White Lacquer"], price_range:"££££", lead_time:"8–10 weeks", badge:"", description:"Solid oak dining table with architectural trestle base. Available in round or rectangular.", features:["Solid oak","Round or rect","Seats 4–12","Contract grade"] },
  { id:"int-007", name:"Atlas Coffee Table", category:"interior-tables", subcategory:"Coffee Tables", type:"interior", material:"Marble & Brass", colors:["Calacatta/Brass","Nero/Bronze","White/Chrome"], price_range:"££££", lead_time:"6–8 weeks", badge:"New", description:"Statement coffee table with polished marble top and hand-finished brass base.", features:["Polished marble","Brass base","Bespoke sizes","COM options"] },
];

// Product illustrations using CSS gradients (no external images needed)
const PRODUCT_VISUALS = {
  "chairs-stools": { bg: "linear-gradient(135deg,#c8b89a 0%,#a0876a 100%)", shape: "🪑" },
  "sofas-modular":  { bg: "linear-gradient(135deg,#8b9db5 0%,#5c6e82 100%)", shape: "🛋️" },
  "tables-benches": { bg: "linear-gradient(135deg,#a89070 0%,#7a6248 100%)", shape: "🪵" },
  "sun-loungers":   { bg: "linear-gradient(135deg,#d4b896 0%,#b8956a 100%)", shape: "☀️" },
  "interior-chairs":{ bg: "linear-gradient(135deg,#b5a88f 0%,#8c7a62 100%)", shape: "🪑" },
  "interior-sofas": { bg: "linear-gradient(135deg,#9aadbb 0%,#6e8896 100%)", shape: "🛋️" },
  "interior-tables":{ bg: "linear-gradient(135deg,#c0b090 0%,#907848 100%)", shape: "🪵" },
  "workplace":      { bg: "linear-gradient(135deg,#aabbc8 0%,#7a8fa0 100%)", shape: "💼" },
  "accessories":    { bg: "linear-gradient(135deg,#9ab59a 0%,#6a8c6a 100%)", shape: "🌿" },
};

// ─── STYLES ───────────────────────────────────────────────────────────────
const S = {
  // Layout
  app: { minHeight:"100vh", background:"#f8f5f0", fontFamily:"'Cormorant Garamond', 'Georgia', serif", color:"#1a1510" },
  
  // NAV
  nav: { position:"fixed", top:0, left:0, right:0, zIndex:100, background:"rgba(248,245,240,0.95)", backdropFilter:"blur(12px)", borderBottom:"1px solid #e8e0d4", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 2.5rem", height:"68px" },
  navLogo: { fontFamily:"'Cormorant Garamond','Georgia',serif", fontSize:"1.55rem", fontWeight:600, letterSpacing:"0.12em", color:"#1a1510", cursor:"pointer", textTransform:"uppercase" },
  navLogoSub: { fontSize:"0.6rem", letterSpacing:"0.35em", color:"#8a7a6a", display:"block", marginTop:"-2px", fontWeight:400 },
  navLinks: { display:"flex", gap:"2rem", listStyle:"none" },
  navLink: { fontSize:"0.72rem", letterSpacing:"0.18em", textTransform:"uppercase", color:"#5a4a3a", cursor:"pointer", transition:"color 0.2s", fontFamily:"'DM Sans','sans-serif'", fontWeight:500 },
  navLinkActive: { color:"#1a1510", borderBottom:"1px solid #1a1510", paddingBottom:"1px" },
  navCta: { padding:"0.5rem 1.4rem", background:"#1a1510", color:"#f8f5f0", fontSize:"0.7rem", letterSpacing:"0.18em", textTransform:"uppercase", border:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:500, transition:"background 0.2s" },

  // HERO
  hero: { marginTop:"68px", height:"88vh", background:"linear-gradient(160deg,#2a1f14 0%,#1a1510 60%,#0e0c0a 100%)", display:"flex", alignItems:"center", justifyContent:"center", textAlign:"center", position:"relative", overflow:"hidden" },
  heroOverlay: { position:"absolute", inset:0, backgroundImage:"radial-gradient(ellipse at 30% 60%, rgba(180,150,100,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 30%, rgba(200,180,140,0.08) 0%, transparent 50%)" },
  heroEyebrow: { fontSize:"0.65rem", letterSpacing:"0.4em", textTransform:"uppercase", color:"#c8a96e", marginBottom:"1.5rem", fontFamily:"'DM Sans',sans-serif", fontWeight:500 },
  heroTitle: { fontSize:"clamp(2.8rem,7vw,5.5rem)", fontWeight:300, lineHeight:1.05, color:"#f0ebe3", letterSpacing:"-0.01em", marginBottom:"1.5rem" },
  heroTitleItalic: { fontStyle:"italic", color:"#c8a96e" },
  heroSub: { fontSize:"0.88rem", color:"#8a7a6a", letterSpacing:"0.1em", marginBottom:"3rem", maxWidth:"480px", margin:"0 auto 3rem", lineHeight:1.8 },
  heroBtns: { display:"flex", gap:"1rem", justifyContent:"center", flexWrap:"wrap" },
  heroBtnPrimary: { padding:"0.85rem 2.4rem", background:"#c8a96e", color:"#1a1510", fontSize:"0.72rem", letterSpacing:"0.2em", textTransform:"uppercase", border:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:600, transition:"all 0.2s" },
  heroBtnSecondary: { padding:"0.85rem 2.4rem", background:"transparent", color:"#f0ebe3", fontSize:"0.72rem", letterSpacing:"0.2em", textTransform:"uppercase", border:"1px solid rgba(240,235,227,0.3)", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:500, transition:"all 0.2s" },
  heroScroll: { position:"absolute", bottom:"2.5rem", left:"50%", transform:"translateX(-50%)", fontSize:"0.62rem", letterSpacing:"0.3em", color:"#5a4a3a", textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif" },

  // SECTION
  section: { padding:"6rem 2.5rem", maxWidth:"1280px", margin:"0 auto" },
  sectionEyebrow: { fontSize:"0.62rem", letterSpacing:"0.4em", textTransform:"uppercase", color:"#c8a96e", marginBottom:"0.8rem", fontFamily:"'DM Sans',sans-serif", fontWeight:500 },
  sectionTitle: { fontSize:"clamp(1.8rem,3.5vw,2.8rem)", fontWeight:300, lineHeight:1.15, marginBottom:"1rem", letterSpacing:"-0.01em" },
  sectionTitleItalic: { fontStyle:"italic" },
  sectionDivider: { width:"48px", height:"1px", background:"#c8a96e", margin:"1.5rem 0" },

  // CATEGORY GRID
  catGrid: { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:"1px", background:"#e8e0d4", border:"1px solid #e8e0d4" },
  catCell: { background:"#f8f5f0", padding:"2rem 1.2rem", textAlign:"center", cursor:"pointer", transition:"all 0.25s" },
  catCellActive: { background:"#1a1510", color:"#f8f5f0" },
  catIcon: { fontSize:"1.8rem", marginBottom:"0.7rem", display:"block" },
  catLabel: { fontSize:"0.7rem", letterSpacing:"0.15em", textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif", fontWeight:500, lineHeight:1.4 },

  // TYPE TOGGLE
  typeToggle: { display:"flex", gap:0, marginBottom:"2.5rem", border:"1px solid #1a1510", width:"fit-content" },
  typeBtn: { padding:"0.6rem 2rem", fontSize:"0.7rem", letterSpacing:"0.18em", textTransform:"uppercase", border:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:500, transition:"all 0.2s", background:"transparent", color:"#1a1510" },
  typeBtnActive: { background:"#1a1510", color:"#f8f5f0" },

  // SEARCH BAR
  searchWrap: { display:"flex", gap:"0", marginBottom:"2.5rem", maxWidth:"520px" },
  searchInput: { flex:1, padding:"0.75rem 1.2rem", border:"1px solid #d4c8b8", background:"#fff", fontSize:"0.88rem", fontFamily:"'Cormorant Garamond','Georgia',serif", outline:"none", color:"#1a1510" },
  searchBtn: { padding:"0.75rem 1.4rem", background:"#1a1510", color:"#f8f5f0", border:"none", cursor:"pointer", fontSize:"0.75rem", fontFamily:"'DM Sans',sans-serif", letterSpacing:"0.1em" },

  // PRODUCT GRID
  productGrid: { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:"2px", background:"#e8e0d4" },
  productCard: { background:"#f8f5f0", cursor:"pointer", transition:"all 0.25s", position:"relative", overflow:"hidden" },
  productImg: { height:"260px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"4rem", position:"relative" },
  productImgOverlay: { position:"absolute", inset:0, background:"rgba(26,21,16,0)", transition:"background 0.3s" },
  productBody: { padding:"1.4rem 1.5rem" },
  productBadge: { fontSize:"0.58rem", letterSpacing:"0.2em", textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif", fontWeight:600, marginBottom:"0.5rem", display:"inline-block" },
  productName: { fontSize:"1.15rem", fontWeight:400, letterSpacing:"0.02em", marginBottom:"0.3rem", lineHeight:1.3 },
  productMaterial: { fontSize:"0.75rem", color:"#8a7a6a", letterSpacing:"0.05em", marginBottom:"0.8rem", fontFamily:"'DM Sans',sans-serif" },
  productFooter: { display:"flex", justifyContent:"space-between", alignItems:"center", borderTop:"1px solid #e8e0d4", paddingTop:"0.8rem" },
  productPrice: { fontSize:"0.88rem", fontWeight:500, color:"#1a1510", letterSpacing:"0.05em" },
  productLead: { fontSize:"0.68rem", color:"#8a7a6a", fontFamily:"'DM Sans',sans-serif", letterSpacing:"0.05em" },

  // MODAL
  modalBg: { position:"fixed", inset:0, background:"rgba(10,8,6,0.7)", zIndex:200, display:"flex", alignItems:"flex-start", justifyContent:"flex-end", backdropFilter:"blur(4px)" },
  modal: { background:"#f8f5f0", width:"min(540px,100vw)", height:"100vh", overflow:"auto", padding:"2.5rem", position:"relative", boxShadow:"-20px 0 60px rgba(0,0,0,0.2)" },
  modalClose: { position:"absolute", top:"1.5rem", right:"1.5rem", background:"none", border:"none", fontSize:"1.2rem", cursor:"pointer", color:"#5a4a3a" },
  modalImg: { height:"280px", borderRadius:"2px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"5rem", marginBottom:"1.5rem" },
  modalTitle: { fontSize:"1.6rem", fontWeight:300, marginBottom:"0.3rem" },
  modalSub: { fontSize:"0.78rem", color:"#8a7a6a", fontFamily:"'DM Sans',sans-serif", letterSpacing:"0.05em", marginBottom:"1.2rem" },
  modalDesc: { fontSize:"0.92rem", lineHeight:1.75, color:"#3a2a1a", marginBottom:"1.5rem" },
  featureChip: { display:"inline-block", padding:"0.25rem 0.7rem", border:"1px solid #d4c8b8", fontSize:"0.68rem", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif", marginRight:"0.4rem", marginBottom:"0.4rem", color:"#5a4a3a" },
  colorDot: { width:"20px", height:"20px", borderRadius:"50%", display:"inline-block", margin:"0 0.25rem", border:"1px solid #d4c8b8", cursor:"pointer", transition:"transform 0.15s" },
  modalCta: { width:"100%", padding:"1rem", background:"#1a1510", color:"#f8f5f0", border:"none", cursor:"pointer", fontSize:"0.72rem", letterSpacing:"0.22em", textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif", fontWeight:500, marginTop:"1.5rem", transition:"background 0.2s" },

  // QUOTE FORM
  formGroup: { marginBottom:"1.2rem" },
  formLabel: { display:"block", fontSize:"0.65rem", letterSpacing:"0.2em", textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif", fontWeight:500, color:"#5a4a3a", marginBottom:"0.4rem" },
  formInput: { width:"100%", padding:"0.7rem 0.9rem", border:"1px solid #d4c8b8", background:"#fff", fontSize:"0.88rem", fontFamily:"'Cormorant Garamond','Georgia',serif", outline:"none", color:"#1a1510", boxSizing:"border-box", transition:"border-color 0.2s" },
  formTextarea: { width:"100%", padding:"0.7rem 0.9rem", border:"1px solid #d4c8b8", background:"#fff", fontSize:"0.88rem", fontFamily:"'Cormorant Garamond','Georgia',serif", outline:"none", color:"#1a1510", boxSizing:"border-box", resize:"vertical", minHeight:"100px" },
  formBtn: { width:"100%", padding:"0.9rem", background:"#c8a96e", color:"#1a1510", border:"none", cursor:"pointer", fontSize:"0.72rem", letterSpacing:"0.22em", textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif", fontWeight:600, transition:"background 0.2s" },
  formSuccess: { background:"#f0f7f0", border:"1px solid #a8c8a8", padding:"1rem 1.2rem", fontSize:"0.88rem", color:"#2a4a2a", textAlign:"center", borderRadius:"2px" },

  // FOOTER
  footer: { background:"#1a1510", color:"#8a7a6a", padding:"4rem 2.5rem 2rem" },
  footerGrid: { display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:"3rem", maxWidth:"1280px", margin:"0 auto 3rem", flexWrap:"wrap" },
  footerLogo: { fontFamily:"'Cormorant Garamond','Georgia',serif", fontSize:"1.4rem", fontWeight:600, letterSpacing:"0.12em", color:"#f0ebe3", textTransform:"uppercase", marginBottom:"0.8rem" },
  footerDesc: { fontSize:"0.82rem", lineHeight:1.8, color:"#6a5a4a", maxWidth:"280px" },
  footerHeading: { fontSize:"0.62rem", letterSpacing:"0.3em", textTransform:"uppercase", color:"#f0ebe3", fontFamily:"'DM Sans',sans-serif", fontWeight:600, marginBottom:"1rem" },
  footerLink: { display:"block", fontSize:"0.8rem", color:"#6a5a4a", marginBottom:"0.5rem", cursor:"pointer", transition:"color 0.2s", fontFamily:"'DM Sans',sans-serif" },
  footerBottom: { borderTop:"1px solid #2a2018", paddingTop:"1.5rem", display:"flex", justifyContent:"space-between", alignItems:"center", maxWidth:"1280px", margin:"0 auto" },
  footerCopy: { fontSize:"0.7rem", color:"#4a3a2a", fontFamily:"'DM Sans',sans-serif", letterSpacing:"0.05em" },

  // NEWSLETTER strip
  newsletter: { background:"#2a1f14", padding:"4rem 2.5rem", textAlign:"center" },
  newsletterTitle: { fontSize:"1.6rem", color:"#f0ebe3", fontWeight:300, marginBottom:"0.5rem" },
  newsletterSub: { fontSize:"0.82rem", color:"#6a5a4a", fontFamily:"'DM Sans',sans-serif", marginBottom:"2rem" },
  newsletterForm: { display:"flex", gap:0, maxWidth:"420px", margin:"0 auto" },
  newsletterInput: { flex:1, padding:"0.8rem 1.2rem", border:"1px solid #3a2a1a", background:"#1a1510", color:"#f0ebe3", fontSize:"0.85rem", fontFamily:"'Cormorant Garamond','Georgia',serif", outline:"none" },
  newsletterBtn: { padding:"0.8rem 1.4rem", background:"#c8a96e", color:"#1a1510", border:"none", cursor:"pointer", fontSize:"0.7rem", letterSpacing:"0.15em", fontFamily:"'DM Sans',sans-serif", fontWeight:600 },

  // BADGE COLORS
  badgeNew: { color:"#2a6e2a" },
  badgeBestseller: { color:"#c8a96e" },
  badgeBespoke: { color:"#6e4a8e" },

  // STATS bar
  statsBar: { background:"#1a1510", padding:"2rem 2.5rem", display:"flex", justifyContent:"center", gap:"4rem", flexWrap:"wrap" },
  statItem: { textAlign:"center" },
  statNum: { fontSize:"2rem", fontWeight:300, color:"#c8a96e", display:"block", fontFamily:"'Cormorant Garamond','Georgia',serif" },
  statLabel: { fontSize:"0.62rem", letterSpacing:"0.25em", textTransform:"uppercase", color:"#6a5a4a", fontFamily:"'DM Sans',sans-serif" },
};

const COLOR_MAP = {
  "Anthracite":"#444","White":"#f5f5f5","Taupe":"#b5a898","Natural Teak":"#c8a96e",
  "Charcoal":"#3a3a3a","Sand":"#d4c4a0","Natural":"#c8b080","Espresso":"#4a2a10",
  "Slate":"#6a7a8a","Brushed Steel":"#c0b8b0","Matte Black":"#1a1a1a","Gold":"#d4a840",
  "White/White":"#f5f5f5","Taupe/Taupe":"#b5a898","Anthracite/White":"#444",
  "Oatmeal":"#e8d8c0","Slate Blue":"#6a7a9a","Forest Green":"#3a5a3a","Custom":"#aaa",
  "Natural Oak":"#c8a870","Smoked Oak":"#8a6a48","Calacatta/Brass":"#f0e8d8",
  "Olive":"#7a8a48","Terracotta":"#c87850","Cream":"#f0e8d8","Linen":"#e8dcc8",
};

const getBadgeStyle = (badge) => {
  if (badge === "New") return S.badgeNew;
  if (badge === "Bestseller") return S.badgeBestseller;
  if (badge === "Bespoke") return S.badgeBespoke;
  return {};
};

// ─── APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [typeFilter, setTypeFilter] = useState("exterior");
  const [activeCategory, setActiveCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quoteItems, setQuoteItems] = useState([]);
  const [showQuote, setShowQuote] = useState(false);
  const [quoteForm, setQuoteForm] = useState({ name:"", email:"", phone:"", company:"", message:"" });
  const [quoteSuccess, setQuoteSuccess] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [contactForm, setContactForm] = useState({ name:"", email:"", subject:"", message:"" });
  const [contactSuccess, setContactSuccess] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  const filteredProducts = PRODUCTS.filter(p => {
    const matchType = typeFilter === "all" || p.type === typeFilter;
    const matchCat = !activeCategory || p.category === activeCategory;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.material.toLowerCase().includes(search.toLowerCase());
    return matchType && matchCat && matchSearch;
  });

  const filteredCategories = CATEGORIES.filter(c => typeFilter === "all" || c.type === typeFilter);

  const addToQuote = (product) => {
    if (!quoteItems.find(i => i.id === product.id)) {
      setQuoteItems(prev => [...prev, product]);
    }
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    // Simulate API call to FastAPI POST /api/quotes
    await new Promise(r => setTimeout(r, 800));
    const ref = "KK-" + Math.random().toString(36).substring(2,8).toUpperCase();
    setQuoteSuccess(ref);
    setQuoteItems([]);
    setQuoteForm({ name:"", email:"", phone:"", company:"", message:"" });
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    await new Promise(r => setTimeout(r, 400));
    setNewsletterDone(true);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    await new Promise(r => setTimeout(r, 600));
    setContactSuccess(true);
    setContactForm({ name:"", email:"", subject:"", message:"" });
  };

  return (
    <div style={S.app}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />

      {/* ── NAV ── */}
      <nav style={S.nav}>
        <div style={{cursor:"pointer"}} onClick={() => { setPage("home"); setActiveCategory(null); }}>
          <span style={S.navLogo}>KK <span style={{color:"#c8a96e"}}>Interiors</span></span>
          <span style={S.navLogoSub}>CONTRACT FURNITURE</span>
        </div>
        <ul style={S.navLinks}>
          {[
            {label:"Exterior", action:()=>{setPage("products");setTypeFilter("exterior");setActiveCategory(null);}},
            {label:"Interior", action:()=>{setPage("products");setTypeFilter("interior");setActiveCategory(null);}},
            {label:"Bespoke", action:()=>setPage("bespoke")},
            {label:"Projects", action:()=>setPage("projects")},
            {label:"Contact", action:()=>setPage("contact")},
          ].map(({label,action}) => (
            <li key={label} style={{...S.navLink,...(page===label.toLowerCase()?S.navLinkActive:{})}} onClick={action}>{label}</li>
          ))}
        </ul>
        <button style={S.navCta} onClick={() => setShowQuote(true)}>
          Request Quote {quoteItems.length > 0 && `(${quoteItems.length})`}
        </button>
      </nav>

      {/* ── HOME ── */}
      {page === "home" && (
        <>
          {/* Hero */}
          <div style={S.hero}>
            <div style={S.heroOverlay} />
            <div style={{position:"relative",zIndex:1,padding:"0 2rem"}}>
              <p style={S.heroEyebrow}>Contract Furniture Since 1985</p>
              <h1 style={S.heroTitle}>
                Furniture that<br/><span style={S.heroTitleItalic}>defines spaces</span>
              </h1>
              <p style={{...S.heroSub, margin:"0 auto 2.5rem"}}>
                Premium exterior & interior furniture for hospitality, workplace and bespoke projects worldwide.
              </p>
              <div style={S.heroBtns}>
                <button style={S.heroBtnPrimary} onClick={() => { setPage("products"); setTypeFilter("exterior"); }}>Explore Exterior</button>
                <button style={S.heroBtnSecondary} onClick={() => { setPage("products"); setTypeFilter("interior"); }}>Interior Collection</button>
              </div>
            </div>
            <p style={S.heroScroll}>↓ Scroll to explore</p>
          </div>

          {/* Stats */}
          <div style={S.statsBar}>
            {[["40+","Years Experience"],["3,000+","Products"],["60+","Countries"],["Bespoke","Made to Order"]].map(([n,l]) => (
              <div key={l} style={S.statItem}><span style={S.statNum}>{n}</span><span style={S.statLabel}>{l}</span></div>
            ))}
          </div>

          {/* Featured */}
          <div style={{...S.section}}>
            <p style={S.sectionEyebrow}>Curated Selection</p>
            <h2 style={S.sectionTitle}>Featured <span style={S.sectionTitleItalic}>Pieces</span></h2>
            <div style={S.sectionDivider} />
            <div style={S.productGrid}>
              {PRODUCTS.filter(p => p.badge === "Bestseller" || p.badge === "New").slice(0,6).map(p => (
                <ProductCard key={p.id} product={p} onView={setSelectedProduct} onQuote={addToQuote} hovered={hoveredCard===p.id} onHover={setHoveredCard} />
              ))}
            </div>
          </div>

          {/* Categories strip */}
          <div style={{background:"#f0ebe3",padding:"4rem 2.5rem"}}>
            <div style={{maxWidth:"1280px",margin:"0 auto"}}>
              <p style={S.sectionEyebrow}>Browse by Category</p>
              <h2 style={{...S.sectionTitle,marginBottom:"2rem"}}>The <span style={S.sectionTitleItalic}>Collections</span></h2>
              <div style={S.catGrid}>
                {CATEGORIES.slice(0,8).map(cat => (
                  <div key={cat.id} style={S.catCell} onClick={() => { setPage("products"); setTypeFilter(cat.type); setActiveCategory(cat.id); }}
                    onMouseEnter={e => { e.currentTarget.style.background="#1a1510"; e.currentTarget.style.color="#f8f5f0"; }}
                    onMouseLeave={e => { e.currentTarget.style.background="#f8f5f0"; e.currentTarget.style.color="#1a1510"; }}>
                    <span style={S.catIcon}>{cat.icon}</span>
                    <span style={S.catLabel}>{cat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bespoke strip */}
          <div style={{background:"#1a1510",padding:"6rem 2.5rem",textAlign:"center"}}>
            <p style={{...S.sectionEyebrow,color:"#c8a96e"}}>Made to Order</p>
            <h2 style={{...S.sectionTitle,color:"#f0ebe3",textAlign:"center",marginBottom:"1rem"}}>Bespoke <span style={{fontStyle:"italic"}}>Furniture</span></h2>
            <p style={{color:"#6a5a4a",fontFamily:"'DM Sans',sans-serif",fontSize:"0.9rem",maxWidth:"560px",margin:"0 auto 2rem",lineHeight:1.8}}>
              We work closely with architects, interior designers, and specifiers to create distinctive pieces and stunning collections tailored to your exact vision.
            </p>
            <button style={S.heroBtnPrimary} onClick={() => setPage("bespoke")}>Discover Bespoke</button>
          </div>

          {/* Newsletter */}
          <div style={S.newsletter}>
            <h2 style={S.newsletterTitle}>Stay <span style={{fontStyle:"italic"}}>Inspired</span></h2>
            <p style={S.newsletterSub}>New collections, project stories and design insights — direct to your inbox.</p>
            {newsletterDone ? (
              <p style={{color:"#c8a96e",fontFamily:"'DM Sans',sans-serif",fontSize:"0.9rem"}}>✓ Thank you for subscribing.</p>
            ) : (
              <form style={S.newsletterForm} onSubmit={handleNewsletterSubmit}>
                <input type="email" required placeholder="Your email address" value={newsletterEmail} onChange={e=>setNewsletterEmail(e.target.value)} style={S.newsletterInput} />
                <button type="submit" style={S.newsletterBtn}>Subscribe</button>
              </form>
            )}
          </div>
        </>
      )}

      {/* ── PRODUCTS PAGE ── */}
      {page === "products" && (
        <div style={{marginTop:"68px"}}>
          {/* Page header */}
          <div style={{background:"#1a1510",padding:"4rem 2.5rem"}}>
            <div style={{maxWidth:"1280px",margin:"0 auto"}}>
              <p style={{...S.sectionEyebrow,color:"#c8a96e"}}>Collections</p>
              <h1 style={{...S.sectionTitle,color:"#f0ebe3",marginBottom:0}}>
                {typeFilter === "exterior" ? "Exterior" : typeFilter === "interior" ? "Interior" : "All"} <span style={{fontStyle:"italic"}}>Furniture</span>
              </h1>
            </div>
          </div>

          <div style={{...S.section,paddingTop:"3rem"}}>
            {/* Controls */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"1rem",marginBottom:"2rem"}}>
              <div style={S.typeToggle}>
                {["exterior","interior","all"].map(t => (
                  <button key={t} style={t===typeFilter?{...S.typeBtn,...S.typeBtnActive}:S.typeBtn}
                    onClick={() => { setTypeFilter(t); setActiveCategory(null); }}>
                    {t.charAt(0).toUpperCase()+t.slice(1)}
                  </button>
                ))}
              </div>
              <div style={S.searchWrap}>
                <input value={searchInput} onChange={e=>setSearchInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&setSearch(searchInput)} placeholder="Search by name or material…" style={S.searchInput} />
                <button style={S.searchBtn} onClick={()=>setSearch(searchInput)}>Search</button>
                {search && <button style={{...S.searchBtn,background:"#8a7a6a"}} onClick={()=>{setSearch("");setSearchInput("");}}>✕</button>}
              </div>
            </div>

            {/* Category filter */}
            <div style={{display:"flex",gap:"0.5rem",flexWrap:"wrap",marginBottom:"2.5rem"}}>
              <button style={{padding:"0.45rem 1.1rem",border:"1px solid",borderColor:!activeCategory?"#1a1510":"#d4c8b8",background:!activeCategory?"#1a1510":"transparent",color:!activeCategory?"#f8f5f0":"#5a4a3a",fontSize:"0.68rem",letterSpacing:"0.12em",textTransform:"uppercase",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}
                onClick={()=>setActiveCategory(null)}>All</button>
              {filteredCategories.map(cat => (
                <button key={cat.id} style={{padding:"0.45rem 1.1rem",border:"1px solid",borderColor:activeCategory===cat.id?"#1a1510":"#d4c8b8",background:activeCategory===cat.id?"#1a1510":"transparent",color:activeCategory===cat.id?"#f8f5f0":"#5a4a3a",fontSize:"0.68rem",letterSpacing:"0.12em",textTransform:"uppercase",cursor:"pointer",fontFamily:"'DM Sans',sans-serif"}}
                  onClick={()=>setActiveCategory(activeCategory===cat.id?null:cat.id)}>
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            <p style={{fontSize:"0.75rem",color:"#8a7a6a",fontFamily:"'DM Sans',sans-serif",letterSpacing:"0.05em",marginBottom:"1.5rem"}}>
              {filteredProducts.length} products
            </p>

            {/* Grid */}
            {filteredProducts.length > 0 ? (
              <div style={S.productGrid}>
                {filteredProducts.map(p => (
                  <ProductCard key={p.id} product={p} onView={setSelectedProduct} onQuote={addToQuote} hovered={hoveredCard===p.id} onHover={setHoveredCard} />
                ))}
              </div>
            ) : (
              <div style={{textAlign:"center",padding:"6rem 0",color:"#8a7a6a"}}>
                <p style={{fontSize:"2rem",marginBottom:"0.5rem"}}>—</p>
                <p style={{fontFamily:"'DM Sans',sans-serif",fontSize:"0.85rem"}}>No products found for this selection.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── BESPOKE PAGE ── */}
      {page === "bespoke" && (
        <div style={{marginTop:"68px"}}>
          <div style={{background:"#1a1510",padding:"5rem 2.5rem",textAlign:"center"}}>
            <p style={{...S.sectionEyebrow,color:"#c8a96e"}}>Tailored for You</p>
            <h1 style={{...S.sectionTitle,color:"#f0ebe3",textAlign:"center"}}>Bespoke <span style={{fontStyle:"italic"}}>Furniture</span></h1>
          </div>
          <div style={{...S.section,maxWidth:"760px"}}>
            <p style={S.sectionEyebrow}>Our Process</p>
            <h2 style={{...S.sectionTitle,marginBottom:"1rem"}}>Crafted to <span style={{fontStyle:"italic"}}>Your Vision</span></h2>
            <div style={S.sectionDivider} />
            <p style={{fontSize:"1rem",lineHeight:1.9,color:"#3a2a1a",marginBottom:"2rem"}}>
              Collaborating with specifiers, architects, and interior designers, KK Interiors provides contract furniture for diverse projects worldwide. Bespoke furniture is a core aspect of our business — we enjoy working closely with clients to design and create distinctive pieces or stunning collections.
            </p>
            {[["01 — Brief","Tell us your vision, space, and requirements."],["02 — Design","Our team develops concepts and CADs for your approval."],["03 — Sample","We produce a pre-production sample for sign-off."],["04 — Manufacture","Production begins in our partner factories."],["05 — Delivery","White-glove delivery and installation available."]].map(([step,desc]) => (
              <div key={step} style={{display:"flex",gap:"1.5rem",marginBottom:"1.5rem",paddingBottom:"1.5rem",borderBottom:"1px solid #e8e0d4"}}>
                <span style={{fontSize:"0.72rem",letterSpacing:"0.2em",color:"#c8a96e",fontFamily:"'DM Sans',sans-serif",minWidth:"80px",paddingTop:"3px"}}>{step}</span>
                <span style={{fontSize:"0.92rem",lineHeight:1.7,color:"#3a2a1a"}}>{desc}</span>
              </div>
            ))}
            <button style={{...S.heroBtnPrimary,marginTop:"1rem"}} onClick={()=>setPage("contact")}>Start a Bespoke Enquiry</button>
          </div>
        </div>
      )}

      {/* ── PROJECTS PAGE ── */}
      {page === "projects" && (
        <div style={{marginTop:"68px"}}>
          <div style={{background:"#1a1510",padding:"5rem 2.5rem",textAlign:"center"}}>
            <p style={{...S.sectionEyebrow,color:"#c8a96e"}}>Portfolio</p>
            <h1 style={{...S.sectionTitle,color:"#f0ebe3",textAlign:"center"}}>Our <span style={{fontStyle:"italic"}}>Projects</span></h1>
          </div>
          <div style={S.section}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))",gap:"2px",background:"#e8e0d4"}}>
              {[{name:"The Corinthia, London",type:"Hotel Terrace",items:"Ext-008, Ext-012, Ext-013",bg:"linear-gradient(135deg,#2a1f14,#4a3520)"},{name:"Canary Wharf Office HQ",type:"Workplace",items:"Int-001, Int-003, Int-006",bg:"linear-gradient(135deg,#1a2a3a,#2a3a4a)"},{name:"Hotel Negresco, Nice",type:"Poolside & Terrace",items:"Ext-001, Ext-006, Ext-012",bg:"linear-gradient(135deg,#2a1a10,#4a3010)"},{name:"BAFTA Members Room",type:"Interior Lounge",items:"Int-002, Int-004, Int-007",bg:"linear-gradient(135deg,#1a1a2a,#2a1a30)"},{name:"Soho House Barcelona",type:"Exterior Terrace",items:"Ext-002, Ext-007, Ext-010",bg:"linear-gradient(135deg,#1a2a1a,#2a3a20)"},{name:"Four Seasons Dubai",type:"Poolside",items:"Ext-005, Ext-012, Ext-013",bg:"linear-gradient(135deg,#2a2010,#3a2a10)"}].map((proj) => (
                <div key={proj.name} style={{background:"#f8f5f0",overflow:"hidden"}}>
                  <div style={{height:"220px",background:proj.bg,display:"flex",alignItems:"flex-end",padding:"1.5rem"}}>
                    <div>
                      <p style={{fontSize:"0.6rem",letterSpacing:"0.25em",textTransform:"uppercase",color:"#c8a96e",fontFamily:"'DM Sans',sans-serif",marginBottom:"0.3rem"}}>{proj.type}</p>
                      <h3 style={{fontSize:"1.2rem",fontWeight:300,color:"#f0ebe3"}}>{proj.name}</h3>
                    </div>
                  </div>
                  <div style={{padding:"1.2rem 1.4rem"}}>
                    <p style={{fontSize:"0.75rem",color:"#8a7a6a",fontFamily:"'DM Sans',sans-serif"}}>Products: {proj.items}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── CONTACT PAGE ── */}
      {page === "contact" && (
        <div style={{marginTop:"68px"}}>
          <div style={{background:"#1a1510",padding:"5rem 2.5rem",textAlign:"center"}}>
            <p style={{...S.sectionEyebrow,color:"#c8a96e"}}>Get in Touch</p>
            <h1 style={{...S.sectionTitle,color:"#f0ebe3",textAlign:"center"}}>Contact <span style={{fontStyle:"italic"}}>Us</span></h1>
          </div>
          <div style={{...S.section,display:"grid",gridTemplateColumns:"1fr 1.2fr",gap:"4rem",alignItems:"start"}}>
            <div>
              <p style={S.sectionEyebrow}>We'd Love to Hear From You</p>
              <h2 style={{...S.sectionTitle,marginBottom:"1rem"}}>Let's <span style={{fontStyle:"italic"}}>Talk</span></h2>
              <div style={S.sectionDivider} />
              {[["📍","Address","Studio 12, Design Quarter\nLondon, EC2A 4NE"],["📞","Telephone","+44 (0)20 7000 0000"],["✉️","Email","enquiries@kkinteriors.co.uk"],["🕐","Studio Hours","Mon–Fri: 9:00 – 17:30"]].map(([icon,label,val]) => (
                <div key={label} style={{display:"flex",gap:"1rem",marginBottom:"1.5rem"}}>
                  <span style={{fontSize:"1.1rem",marginTop:"2px"}}>{icon}</span>
                  <div>
                    <p style={{fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif",color:"#8a7a6a",marginBottom:"0.2rem"}}>{label}</p>
                    <p style={{fontSize:"0.92rem",lineHeight:1.6,color:"#1a1510",whiteSpace:"pre-line"}}>{val}</p>
                  </div>
                </div>
              ))}
            </div>
            <div>
              {contactSuccess ? (
                <div style={S.formSuccess}><p style={{fontSize:"1.1rem",fontWeight:500,marginBottom:"0.3rem"}}>Message Received</p><p style={{fontSize:"0.85rem",fontFamily:"'DM Sans',sans-serif"}}>Thank you for reaching out. We'll respond within 1 business day.</p></div>
              ) : (
                <form onSubmit={handleContactSubmit}>
                  {[["name","Full Name","text"],["email","Email Address","email"],["subject","Subject","text"]].map(([field,label,type]) => (
                    <div key={field} style={S.formGroup}>
                      <label style={S.formLabel}>{label}</label>
                      <input required type={type} value={contactForm[field]} onChange={e=>setContactForm(p=>({...p,[field]:e.target.value}))} style={S.formInput} />
                    </div>
                  ))}
                  <div style={S.formGroup}>
                    <label style={S.formLabel}>Message</label>
                    <textarea required value={contactForm.message} onChange={e=>setContactForm(p=>({...p,message:e.target.value}))} style={S.formTextarea} />
                  </div>
                  <button type="submit" style={S.formBtn}>Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── FOOTER (on all pages) ── */}
      <footer style={S.footer}>
        <div style={S.footerGrid}>
          <div>
            <div style={S.footerLogo}>KK <span style={{color:"#c8a96e"}}>Interiors</span></div>
            <p style={S.footerDesc}>Premium contract furniture for hospitality, workplace and residential projects. Exterior and interior collections, plus fully bespoke design service.</p>
          </div>
          <div>
            <p style={S.footerHeading}>Exterior</p>
            {["Chairs & Stools","Sofas & Modular","Tables & Benches","Sun Loungers","Umbrellas"].map(l=><span key={l} style={S.footerLink}>{l}</span>)}
          </div>
          <div>
            <p style={S.footerHeading}>Interior</p>
            {["Chairs & Stools","Sofas & Beds","Tables & Consoles","Workplace","Accessories"].map(l=><span key={l} style={S.footerLink}>{l}</span>)}
          </div>
          <div>
            <p style={S.footerHeading}>Company</p>
            {["About Us","Bespoke","Projects","Contact","Brochure"].map(l=><span key={l} style={S.footerLink}>{l}</span>)}
          </div>
        </div>
        <div style={S.footerBottom}>
          <p style={S.footerCopy}>© 2026 KK Interiors. All rights reserved.</p>
          <p style={S.footerCopy}>API: FastAPI · Frontend: React</p>
        </div>
      </footer>

      {/* ── PRODUCT DETAIL MODAL ── */}
      {selectedProduct && (
        <div style={S.modalBg} onClick={()=>setSelectedProduct(null)}>
          <div style={S.modal} onClick={e=>e.stopPropagation()}>
            <button style={S.modalClose} onClick={()=>setSelectedProduct(null)}>✕</button>
            <div style={{...S.modalImg, background: PRODUCT_VISUALS[selectedProduct.category]?.bg || "#c8b898"}}>
              <span>{PRODUCT_VISUALS[selectedProduct.category]?.shape || "🪑"}</span>
            </div>
            <p style={{fontSize:"0.6rem",letterSpacing:"0.25em",textTransform:"uppercase",color:"#c8a96e",fontFamily:"'DM Sans',sans-serif",marginBottom:"0.4rem"}}>{selectedProduct.subcategory}</p>
            <h2 style={S.modalTitle}>{selectedProduct.name}</h2>
            <p style={S.modalSub}>{selectedProduct.material} · {selectedProduct.price_range} · Lead time: {selectedProduct.lead_time}</p>
            <p style={S.modalDesc}>{selectedProduct.description}</p>
            <div style={{marginBottom:"1.2rem"}}>
              <p style={{fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif",color:"#8a7a6a",marginBottom:"0.6rem"}}>Features</p>
              {selectedProduct.features.map(f=><span key={f} style={S.featureChip}>{f}</span>)}
            </div>
            <div style={{marginBottom:"1rem"}}>
              <p style={{fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif",color:"#8a7a6a",marginBottom:"0.6rem"}}>Colours</p>
              {selectedProduct.colors.map(c=>(
                <span key={c} title={c} style={{...S.colorDot, background: COLOR_MAP[c] || "#ccc"}} />
              ))}
            </div>
            <button style={S.modalCta} onClick={()=>{ addToQuote(selectedProduct); setSelectedProduct(null); setShowQuote(true); }}>
              Add to Quote Request
            </button>
          </div>
        </div>
      )}

      {/* ── QUOTE PANEL ── */}
      {showQuote && (
        <div style={S.modalBg} onClick={()=>setShowQuote(false)}>
          <div style={S.modal} onClick={e=>e.stopPropagation()}>
            <button style={S.modalClose} onClick={()=>setShowQuote(false)}>✕</button>
            <p style={{...S.sectionEyebrow,marginBottom:"0.3rem"}}>Quote Request</p>
            <h2 style={{...S.modalTitle,marginBottom:"1.5rem"}}>Request a <span style={{fontStyle:"italic"}}>Quote</span></h2>

            {quoteSuccess ? (
              <div style={S.formSuccess}>
                <p style={{fontSize:"1.1rem",fontWeight:500,marginBottom:"0.5rem"}}>Quote Received ✓</p>
                <p style={{fontSize:"0.85rem",fontFamily:"'DM Sans',sans-serif",marginBottom:"0.3rem"}}>Reference: <strong>{quoteSuccess}</strong></p>
                <p style={{fontSize:"0.82rem",fontFamily:"'DM Sans',sans-serif",color:"#4a6a4a"}}>We'll respond within 24 hours.</p>
                <button style={{...S.formBtn,marginTop:"1rem",background:"#1a1510",color:"#f8f5f0"}} onClick={()=>{setShowQuote(false);setQuoteSuccess(null);}}>Close</button>
              </div>
            ) : (
              <>
                {quoteItems.length > 0 && (
                  <div style={{marginBottom:"1.5rem"}}>
                    <p style={{fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif",color:"#8a7a6a",marginBottom:"0.7rem"}}>Selected Products ({quoteItems.length})</p>
                    {quoteItems.map(item=>(
                      <div key={item.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"0.6rem 0",borderBottom:"1px solid #e8e0d4"}}>
                        <div>
                          <p style={{fontSize:"0.88rem",fontWeight:500}}>{item.name}</p>
                          <p style={{fontSize:"0.72rem",color:"#8a7a6a",fontFamily:"'DM Sans',sans-serif"}}>{item.material}</p>
                        </div>
                        <button style={{background:"none",border:"none",color:"#8a7a6a",cursor:"pointer",fontSize:"0.9rem"}} onClick={()=>setQuoteItems(p=>p.filter(i=>i.id!==item.id))}>✕</button>
                      </div>
                    ))}
                  </div>
                )}
                <form onSubmit={handleQuoteSubmit}>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.8rem"}}>
                    {[["name","Full Name"],["company","Company"]].map(([f,l])=>(
                      <div key={f} style={S.formGroup}>
                        <label style={S.formLabel}>{l}</label>
                        <input type="text" value={quoteForm[f]} onChange={e=>setQuoteForm(p=>({...p,[f]:e.target.value}))} style={S.formInput} />
                      </div>
                    ))}
                  </div>
                  {[["email","Email Address","email"],["phone","Phone (optional)","tel"]].map(([f,l,t])=>(
                    <div key={f} style={S.formGroup}>
                      <label style={S.formLabel}>{l}</label>
                      <input type={t} required={f==="email"} value={quoteForm[f]} onChange={e=>setQuoteForm(p=>({...p,[f]:e.target.value}))} style={S.formInput} />
                    </div>
                  ))}
                  <div style={S.formGroup}>
                    <label style={S.formLabel}>Project Details</label>
                    <textarea value={quoteForm.message} onChange={e=>setQuoteForm(p=>({...p,message:e.target.value}))} style={S.formTextarea} placeholder="Tell us about your project, quantities, timeline…" />
                  </div>
                  <button type="submit" style={S.formBtn}>Submit Quote Request</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PRODUCT CARD COMPONENT ───────────────────────────────────────────────
function ProductCard({ product, onView, onQuote, hovered, onHover }) {
  const vis = PRODUCT_VISUALS[product.category] || { bg:"linear-gradient(135deg,#c8b898,#a09080)", shape:"🪑" };
  return (
    <div style={{...S.productCard, boxShadow:hovered?"inset 0 0 0 2px #1a1510":"none"}}
      onMouseEnter={()=>onHover(product.id)}
      onMouseLeave={()=>onHover(null)}>
      <div style={{...S.productImg, background:vis.bg}} onClick={()=>onView(product)}>
        <span style={{filter:"drop-shadow(0 4px 12px rgba(0,0,0,0.3))"}}>{vis.shape}</span>
        {hovered && (
          <div style={{position:"absolute",inset:0,background:"rgba(26,21,16,0.5)",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.6rem"}}>
            <button style={{padding:"0.5rem 1rem",background:"#f8f5f0",color:"#1a1510",border:"none",cursor:"pointer",fontSize:"0.68rem",letterSpacing:"0.15em",textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif",fontWeight:600}} onClick={e=>{e.stopPropagation();onView(product);}}>View</button>
            <button style={{padding:"0.5rem 1rem",background:"#c8a96e",color:"#1a1510",border:"none",cursor:"pointer",fontSize:"0.68rem",letterSpacing:"0.15em",textTransform:"uppercase",fontFamily:"'DM Sans',sans-serif",fontWeight:600}} onClick={e=>{e.stopPropagation();onQuote(product);}}>+ Quote</button>
          </div>
        )}
      </div>
      <div style={S.productBody}>
        {product.badge && <span style={{...S.productBadge,...getBadgeStyle(product.badge)}}>{product.badge}</span>}
        <h3 style={S.productName} onClick={()=>onView(product)}>{product.name}</h3>
        <p style={S.productMaterial}>{product.material}</p>
        <div style={{display:"flex",gap:"0.3rem",marginBottom:"0.8rem"}}>
          {product.colors.slice(0,4).map(c=>(
            <span key={c} title={c} style={{width:"14px",height:"14px",borderRadius:"50%",background:COLOR_MAP[c]||"#ccc",border:"1px solid #e8e0d4",display:"inline-block"}} />
          ))}
        </div>
        <div style={S.productFooter}>
          <span style={S.productPrice}>{product.price_range}</span>
          <span style={S.productLead}>{product.lead_time}</span>
        </div>
      </div>
    </div>
  );
}
