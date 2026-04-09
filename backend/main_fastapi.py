"""
KK Interiors — FastAPI Backend
Run: uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
import uuid

app = FastAPI(title="KK Interiors API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── MODELS ────────────────────────────────────────────────
class QuoteRequest(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    product_ids: List[str]
    message: Optional[str] = None

class ContactRequest(BaseModel):
    name: str
    email: str
    subject: str
    message: str

class NewsletterRequest(BaseModel):
    email: str

# ─── DATA ──────────────────────────────────────────────────
CATEGORIES = [
    {"id": "chairs-stools",        "label": "Chairs & Stools",              "icon": "🪑", "type": "exterior"},
    {"id": "sofas-modular",        "label": "Sofas & Modular Seating",      "icon": "🛋️", "type": "exterior"},
    {"id": "tables-benches",       "label": "Tables, Benches & Poufs",      "icon": "🪵", "type": "exterior"},
    {"id": "sun-loungers",         "label": "Sun Loungers & Pavilions",     "icon": "☀️", "type": "exterior"},
    {"id": "umbrellas-accessories","label": "Umbrellas & Accessories",      "icon": "☂️", "type": "exterior"},
    {"id": "interior-chairs",      "label": "Interior Chairs & Stools",     "icon": "🪑", "type": "interior"},
    {"id": "interior-sofas",       "label": "Interior Sofas & Beds",        "icon": "🛋️", "type": "interior"},
    {"id": "interior-tables",      "label": "Interior Tables & Consoles",   "icon": "🪵", "type": "interior"},
    {"id": "workplace",            "label": "Workplace",                    "icon": "💼", "type": "interior"},
    {"id": "accessories",          "label": "Accessories & Planters",       "icon": "🌿", "type": "interior"},
]

PRODUCTS = [
    # EXTERIOR — Chairs
    {"id":"ext-001","name":"Riviera Dining Side Chair","category":"chairs-stools","subcategory":"Dining Side Chair","type":"exterior","material":"Aluminium & Rope","colors":["Anthracite","White","Taupe"],"price_range":"£££","lead_time":"4–6 weeks","badge":"Bestseller","description":"Lightweight aluminium frame with hand-woven rope seat. Stackable for easy storage. Weather-resistant finish.","features":["Stackable","UV-resistant","Contract grade","Easy clean"]},
    {"id":"ext-002","name":"Monaco Dining Armchair","category":"chairs-stools","subcategory":"Dining Armchair","type":"exterior","material":"Aluminium & Teak","colors":["Natural Teak","Charcoal","Sand"],"price_range":"£££","lead_time":"4–6 weeks","badge":"New","description":"Elegant armchair combining powder-coated aluminium with FSC-certified teak armrests.","features":["FSC Teak","Stackable","All-weather","Contract grade"]},
    {"id":"ext-003","name":"Cabo Lounge Chair","category":"chairs-stools","subcategory":"Lounge Chair","type":"exterior","material":"Wicker & Aluminium","colors":["Natural","Espresso","Slate"],"price_range":"££££","lead_time":"6–8 weeks","badge":"","description":"Deep-set lounge chair with premium synthetic wicker over powder-coated aluminium frame.","features":["Deep comfort","All-weather wicker","Cushion included","Modular compatible"]},
    {"id":"ext-004","name":"Porto Bar Stool","category":"chairs-stools","subcategory":"Bar Stool","type":"exterior","material":"Stainless Steel","colors":["Brushed Steel","Matte Black","Gold"],"price_range":"£££","lead_time":"3–5 weeks","badge":"","description":"Sleek bar stool in marine-grade stainless steel. Perfect for outdoor bars and counters.","features":["Marine-grade steel","Footrest","Adjustable height","Stackable"]},
    {"id":"ext-005","name":"Santorini Wing Back","category":"chairs-stools","subcategory":"Wing Back Chair","type":"exterior","material":"Powder-coated Aluminium","colors":["White","Olive","Terracotta"],"price_range":"££££","lead_time":"6–8 weeks","badge":"New","description":"Statement wing back for terraces and hotel poolside areas. Dramatic silhouette, built for the elements.","features":["Statement design","All-weather","Cushion included","Contract grade"]},
    {"id":"ext-006","name":"Amalfi Stackable Armchair","category":"chairs-stools","subcategory":"Stackable Armchair","type":"exterior","material":"Polypropylene","colors":["White","Anthracite","Olive Green","Terracotta"],"price_range":"££","lead_time":"2–3 weeks","badge":"Bestseller","description":"High-quality polypropylene armchair. Stacks up to 8 high. Ideal for hospitality and events.","features":["Stacks x8","UV stable","Dishwasher safe","Contract grade"]},
    # EXTERIOR — Sofas
    {"id":"ext-007","name":"Ibiza 3-Seater Sofa","category":"sofas-modular","subcategory":"Sofa","type":"exterior","material":"Aluminium & Sunbrella","colors":["Taupe","Charcoal","Cream"],"price_range":"£££££","lead_time":"8–10 weeks","badge":"","description":"Luxury outdoor sofa with marine-grade aluminium frame and Sunbrella fabric cushions. Fully weatherproof.","features":["Sunbrella fabric","Marine-grade frame","Quick-dry cushions","Modular option"]},
    {"id":"ext-008","name":"Costa Modular Sofa Set","category":"sofas-modular","subcategory":"Modular & Banquette","type":"exterior","material":"Aluminium & Teak","colors":["Natural Teak","Storm Grey","Linen"],"price_range":"£££££","lead_time":"10–12 weeks","badge":"Bespoke","description":"Fully configurable modular outdoor sofa system. Mix and match components for any terrace layout.","features":["Fully modular","Bespoke sizing","Teak accents","FSC certified"]},
    # EXTERIOR — Tables
    {"id":"ext-009","name":"Palma Dining Table","category":"tables-benches","subcategory":"Dining Table","type":"exterior","material":"Teak & Aluminium","colors":["Natural Teak","Charcoal frame"],"price_range":"££££","lead_time":"6–8 weeks","badge":"","description":"Generous dining table with FSC-certified solid teak top and powder-coated aluminium base. Extends to seat 10.","features":["Extends to 10 seats","FSC teak top","Aluminium base","All-weather"]},
    {"id":"ext-010","name":"Elba Coffee Table","category":"tables-benches","subcategory":"Coffee Tables & Side Tables","type":"exterior","material":"Ceramic & Aluminium","colors":["Marble White","Slate","Lava Black"],"price_range":"£££","lead_time":"4–6 weeks","badge":"New","description":"Ceramic-topped coffee table with aluminium frame. Scratch and heat resistant surface.","features":["Ceramic top","Heat resistant","Scratch resistant","Lightweight"]},
    {"id":"ext-011","name":"Formentera Bench","category":"tables-benches","subcategory":"Benches & Poufs","type":"exterior","material":"Teak","colors":["Natural Teak","Grey Wash"],"price_range":"£££","lead_time":"4–6 weeks","badge":"","description":"Solid FSC-certified teak bench. Weathers beautifully to silver grey or maintain with teak oil.","features":["FSC teak","Ages beautifully","2m length","Contract grade"]},
    # EXTERIOR — Sun Loungers
    {"id":"ext-012","name":"Capri Sun Lounger","category":"sun-loungers","subcategory":"Sun Lounger","type":"exterior","material":"Aluminium & Batyline","colors":["White/White","Anthracite/White","Taupe/Taupe"],"price_range":"££££","lead_time":"6–8 weeks","badge":"Bestseller","description":"Five-position adjustable sun lounger in powder-coated aluminium with breathable Batyline sling fabric.","features":["5-position back","Batyline sling","Stackable x5","Weatherproof"]},
    {"id":"ext-013","name":"Marbella Pavilion","category":"sun-loungers","subcategory":"Pavilion","type":"exterior","material":"Aluminium & Fabric","colors":["White","Anthracite","Champagne"],"price_range":"£££££","lead_time":"12–14 weeks","badge":"Bespoke","description":"Freestanding aluminium pavilion with integrated canopy. Custom sizing available for any terrace or pool deck.","features":["Freestanding","Custom sizing","Integrated canopy","Wind-rated"]},
    # INTERIOR — Chairs
    {"id":"int-001","name":"Milan Dining Side Chair","category":"interior-chairs","subcategory":"Dining Side Chair","type":"interior","material":"Beech & Fabric","colors":["Natural/Oatmeal","Walnut/Charcoal","Black/Sage"],"price_range":"£££","lead_time":"6–8 weeks","badge":"","description":"Classic European dining chair with solid beech frame and upholstered seat and back. Contract grade.","features":["Solid beech","Fabric choice","Stackable","Contract grade"]},
    {"id":"int-002","name":"Vienna Lounge Chair","category":"interior-chairs","subcategory":"Lounge Chair","type":"interior","material":"Oak & Boucle","colors":["Natural Oak/Ivory","Walnut/Camel","Black/Forest"],"price_range":"££££","lead_time":"8–10 weeks","badge":"New","description":"Sculpted lounge chair with solid oak base and premium boucle upholstery. Timeless Scandinavian form.","features":["Solid oak base","Boucle fabric","Swivel option","Contract grade"]},
    {"id":"int-003","name":"Roma Bar Stool","category":"interior-chairs","subcategory":"Bar Stool","type":"interior","material":"Steel & Leather","colors":["Matte Black/Tan","Chrome/Black","Brass/White"],"price_range":"£££","lead_time":"4–6 weeks","badge":"Bestseller","description":"Industrial-luxe bar stool with welded steel frame and top-grain leather seat. Available in counter and bar height.","features":["Top-grain leather","Counter & bar height","Footrest","Swivel option"]},
    # INTERIOR — Sofas
    {"id":"int-004","name":"Florence Sofa","category":"interior-sofas","subcategory":"Sofa","type":"interior","material":"Solid Oak & Premium Fabric","colors":["Oatmeal","Slate Blue","Forest Green","Charcoal"],"price_range":"£££££","lead_time":"10–12 weeks","badge":"","description":"Generous three-seater sofa with solid oak legs and deep-filled cushions. Available in a full fabric library.","features":["Deep cushions","Solid oak legs","Fabric library","Modular option"]},
    {"id":"int-005","name":"Parma Modular Seating","category":"interior-sofas","subcategory":"Modular & Banquette","type":"interior","material":"Steel frame & Foam","colors":["Custom","Bespoke"],"price_range":"£££££","lead_time":"12–16 weeks","badge":"Bespoke","description":"Fully bespoke modular banquette and lounge seating system. Designed to spec for hospitality and workplace.","features":["Fully bespoke","Any configuration","COM/COL","Contract grade"]},
    # INTERIOR — Tables
    {"id":"int-006","name":"Nordic Dining Table","category":"interior-tables","subcategory":"Dining Table","type":"interior","material":"Solid Oak","colors":["Natural Oak","Smoked Oak","White Lacquer"],"price_range":"££££","lead_time":"8–10 weeks","badge":"","description":"Solid oak dining table with architectural trestle base. Available in round or rectangular.","features":["Solid oak","Round or rect","Seats 4–12","Contract grade"]},
    {"id":"int-007","name":"Atlas Coffee Table","category":"interior-tables","subcategory":"Coffee Tables","type":"interior","material":"Marble & Brass","colors":["Calacatta/Brass","Nero/Bronze","White/Chrome"],"price_range":"££££","lead_time":"6–8 weeks","badge":"New","description":"Statement coffee table with polished marble top and hand-finished brass base. A centrepiece for any lobby.","features":["Polished marble","Brass base","Bespoke sizes","COM options"]},
]

QUOTES_DB: list[dict] = []
CONTACTS_DB: list[dict] = []
NEWSLETTER_DB: list[str] = []

# ─── ROUTES ────────────────────────────────────────────────
@app.get("/")
def root():
    return {"message": "KK Interiors API", "version": "1.0.0", "docs": "/docs"}

@app.get("/api/categories")
def get_categories(type: Optional[str] = Query(None, description="interior | exterior | all")):
    if type and type != "all":
        return [c for c in CATEGORIES if c["type"] == type]
    return CATEGORIES

@app.get("/api/products")
def get_products(
    category: Optional[str] = None,
    type: Optional[str] = None,
    search: Optional[str] = None,
    badge: Optional[str] = None,
    limit: int = 50,
    offset: int = 0,
):
    results = PRODUCTS[:]
    if category:
        results = [p for p in results if p["category"] == category]
    if type:
        results = [p for p in results if p["type"] == type]
    if search:
        q = search.lower()
        results = [p for p in results if q in p["name"].lower() or q in p["description"].lower() or q in p["material"].lower()]
    if badge:
        results = [p for p in results if p["badge"].lower() == badge.lower()]
    total = len(results)
    return {"total": total, "products": results[offset: offset + limit]}

@app.get("/api/products/{product_id}")
def get_product(product_id: str):
    p = next((p for p in PRODUCTS if p["id"] == product_id), None)
    if not p:
        raise HTTPException(404, "Product not found")
    return p

@app.get("/api/featured")
def get_featured():
    featured = [p for p in PRODUCTS if p["badge"] in ("Bestseller", "New")]
    return featured[:6]

@app.post("/api/quotes", status_code=201)
def submit_quote(req: QuoteRequest):
    quote = {
        "id": str(uuid.uuid4())[:8].upper(),
        "created_at": datetime.utcnow().isoformat(),
        "status": "pending",
        **req.dict(),
    }
    QUOTES_DB.append(quote)
    return {"success": True, "quote_ref": quote["id"], "message": f"Quote request received. Reference: {quote['id']}. We'll be in touch within 24 hours."}

@app.post("/api/contact", status_code=201)
def submit_contact(req: ContactRequest):
    entry = {"id": str(uuid.uuid4())[:8], "created_at": datetime.utcnow().isoformat(), **req.dict()}
    CONTACTS_DB.append(entry)
    return {"success": True, "message": "Thank you for your message. We will respond within 1 business day."}

@app.post("/api/newsletter", status_code=201)
def subscribe_newsletter(req: NewsletterRequest):
    if req.email in NEWSLETTER_DB:
        return {"success": True, "message": "You're already subscribed!"}
    NEWSLETTER_DB.append(req.email)
    return {"success": True, "message": "Subscribed successfully. Welcome to KK Interiors."}

@app.get("/api/search")
def search_products(q: str):
    q_lower = q.lower()
    results = [p for p in PRODUCTS if q_lower in p["name"].lower() or q_lower in p["material"].lower() or q_lower in p["description"].lower()]
    return {"query": q, "total": len(results), "products": results}
