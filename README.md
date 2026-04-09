# KK Interiors — Full Stack Furniture Platform

Premium contract furniture website inspired by PS Interiors.
**Stack:** React (frontend) + FastAPI (backend)

---

## 🚀 Quick Start

### Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
# API docs → http://localhost:8000/docs
```

### Frontend (React)
```bash
cd frontend
npx create-react-app . --template minimal   # if not already created
# Replace src/App.jsx with the provided file
npm start
# App → http://localhost:3000
```

---

## 📡 API Endpoints

| Method | Endpoint              | Description                   |
|--------|-----------------------|-------------------------------|
| GET    | /api/categories       | All categories (filter by type)|
| GET    | /api/products         | Products (filter/search/paginate)|
| GET    | /api/products/{id}    | Single product detail         |
| GET    | /api/featured         | Bestseller + New products     |
| GET    | /api/search?q=        | Full-text product search      |
| POST   | /api/quotes           | Submit quote request          |
| POST   | /api/contact          | Submit contact form           |
| POST   | /api/newsletter       | Newsletter subscription       |

---

## 🗂️ Project Structure

```
kk-interiors/
├── backend/
│   ├── main.py            ← FastAPI app + all routes
│   └── requirements.txt
└── frontend/
    └── src/
        └── App.jsx        ← Full React app (single file)
```

---

## ✨ Features

**Frontend (React)**
- Luxury editorial design (Cormorant Garamond typography)
- Home page with hero, stats, featured products, categories
- Products page with type filter (Exterior/Interior/All)
- Category filter + search
- Product detail slide-in panel
- Quote basket with form submission
- Bespoke, Projects, Contact pages
- Newsletter signup
- Fully responsive

**Backend (FastAPI)**
- 19 real products across 10 categories
- Filter by type, category, badge, search query
- Quote request with reference number generation
- Contact form handler
- Newsletter subscription
- Auto Swagger docs at /docs

---

## 🎨 Design Direction

Luxury contract furniture aesthetic:
- **Font:** Cormorant Garamond (editorial serif) + DM Sans (UI)
- **Palette:** Warm cream `#f8f5f0`, deep espresso `#1a1510`, gold accent `#c8a96e`
- **Layout:** Clean editorial grid, 1px dividers, generous whitespace
- **Tone:** Refined, minimal — like a luxury hotel catalogue
