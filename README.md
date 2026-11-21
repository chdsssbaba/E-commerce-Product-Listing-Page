# AuraStore — E-Commerce Product Listing Page with Shopping Cart

[![React](https://img.shields.io/badge/React-19.0.0-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC.svg)](https://tailwindcss.com/)
[![Zustand](https://img.shields.io/badge/Zustand-State_Management-orange.svg)](https://github.com/pmndrs/zustand)
[![Docker](https://img.shields.io/badge/Docker-Multi--stage-2496ED.svg)](https://www.docker.com/)
[![Nginx](https://img.shields.io/badge/Nginx-Production_Alpine-009639.svg)](https://nginx.org/)

A modern, high-performance e-commerce catalog application featuring a glassmorphism design language, synchronized global state with persistent `localStorage`, real-time multi-attribute filtering & sorting, focus-trapped accessible modals, and production-ready multi-stage Docker + Nginx containerization.

---

## 🚀 Key Features

* **Glassmorphism Design**: Frosted glass panels, subtle border reflections, smooth micro-interactions, and fluid transitions without layout shifts.
* **Global State Management**: Zero-boilerplate Zustand store managing cart items, drawer state, and quick view modals.
* **Persistent Cart**: Synchronous hydration and reactive subscription to `localStorage` under the exact key `shopping_cart`.
* **Client-Side Filtering & Sorting**:
  * Multi-attribute filtering (Category + Min/Max Price + Live Title/Description Search).
  * Sort options: Default, Price (Low to High), Price (High to Low), Rating (Highest First).
  * Wrapped in an optimized `useMemo` pipeline to eliminate redundant recalculations.
* **Client-Side Pagination**: Clean 8-item chunks per page with accessible previous/next navigation and numerical page indicators.
* **Accessible Modals & Drawers (WCAG compliant)**:
  * Keyboard navigation with complete Focus Trapping inside open modals.
  * `Escape` key handling and background scroll lock.
  * Semantic HTML and descriptive `aria-label` attributes on icon-only controls.
* **Quick View Dialog**: High-resolution image preview, ratings, and full product description.
* **Multi-Stage Docker & Nginx**: Production-compiled static assets served with Nginx Alpine, including SPA client routing fallback (`try_files $uri $uri/ /index.html;`) and gzip compression.

---

## 🛠️ Tech Stack

* **Framework & Build**: React 19, Vite
* **Styling**: Tailwind CSS v4, Glassmorphism design system
* **State Management**: Zustand
* **Icons**: Lucide React
* **Deployment & Containerization**: Docker, Docker Compose, Nginx Alpine, Render

---

## 📁 Project Structure

```text
├── docs/                      # Project documentation and specifications
│   ├── ARCHITECTURE.md        # Architectural decisions and data flow
│   ├── PROJECT_STRUCTURE.md   # Detailed directory layout
│   ├── WORKFLOW.md            # User flow and component lifecycle
│   ├── DEPLOYMENT.md          # Docker and Render deployment guide
│   ├── FEATURES.md            # Detailed feature breakdown
│   ├── CHANGELOG.md           # Version and development milestones
│   └── API.md                 # Fake Store REST API contract
├── public/                    # Static assets
├── src/
│   ├── components/            # Reusable UI components
│   │   ├── CartSidebar.jsx    # Slide-over cart with quantity modifiers & checkout
│   │   ├── FilterSidebar.jsx  # Category, price range, search & sort controls
│   │   ├── Header.jsx         # Sticky glassmorphism navigation with cart badge
│   │   ├── Pagination.jsx     # Numerical & accessible pagination controls
│   │   ├── ProductCard.jsx    # Product card with image, rating, & add-to-cart
│   │   ├── ProductGrid.jsx    # Responsive CSS Grid with loading skeletons
│   │   └── QuickViewModal.jsx # Focus-trapped detailed product modal
│   ├── hooks/
│   │   ├── useFocusTrap.js    # WCAG focus trapping & Escape key hook
│   │   └── useProducts.js     # REST API data fetching with AbortController
│   ├── store/
│   │   └── useStore.js        # Centralized Zustand store with localStorage sync
│   ├── App.jsx                # Root layout & master filtering pipeline
│   ├── index.css              # Tailwind CSS imports & glassmorphism utilities
│   └── main.jsx               # Application entry point
├── Dockerfile                 # Multi-stage production build (Node -> Nginx)
├── docker-compose.yml         # Container orchestration mapping port 8080:80
├── nginx.conf                 # Nginx server configuration with SPA routing
├── .env.example               # Environment variables template
└── vite.config.js             # Vite configuration with Tailwind plugin
```

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
    API["Fake Store API (REST)"] -->|AbortController Fetch| Hook["useProducts Hook"]
    Hook -->|Raw Products Array| App["App Component"]
    
    subgraph "Client-Side Processing (useMemo)"
        App --> F1["1. Category Filter"]
        F1 --> F2["2. Price Range Filter"]
        F2 --> F3["3. Live Search Filter"]
        F3 --> S1["4. Client-side Sort"]
        S1 --> P1["5. Pagination Slicing"]
    end

    P1 --> Grid["ProductGrid & ProductCard"]
    
    subgraph "Global State Store (Zustand)"
        Store["Zustand Store (useStore)"]
        Store <-->|Sync Subscription| LS[("localStorage ('shopping_cart')")]
    end

    Grid -->|Add to Cart| Store
    Header["Header Nav"] -->|Read Cart Count| Store
    Cart["CartSidebar Drawer"] -->|Read & Update Items| Store
    Modal["QuickView Modal"] -->|Read Product Details| Store
```

---

## 💻 Running Locally

### Prerequisites
* Node.js 18+ (tested on Node 20 / 22)
* npm 9+

### Quick Start
```bash
# 1. Clone repository
git clone https://github.com/chdsssbaba/E-commerce-Product-Listing-Page.git
cd E-commerce-Product-Listing-Page

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 🐳 Running with Docker

The application includes a multi-stage Docker configuration serving static assets via Nginx.

```bash
# Build and run the container in detached mode
docker-compose up -d --build

# Verify running container
docker ps
```
The application will be accessible at **`http://localhost:8080`**.

To stop the container:
```bash
docker-compose down
```

---

## 🧪 Testing Application Features

1. **Product Grid & Skeletons**: Refresh page to view smooth skeleton loaders before products populate.
2. **Filtering & Sorting**:
   * Select a category (e.g. *electronics*); the grid updates instantly.
   * Enter min/max price (e.g. `$20` to `$100`); filters combine cumulatively.
   * Switch sorting to *Price: Low to High*; products sort without re-fetching from API.
3. **Cart Persistence**:
   * Add items to cart. Observe header counter badge update.
   * Open cart drawer, adjust quantities or delete items.
   * Reload the browser tab; cart contents remain preserved via `localStorage`.
4. **Accessibility & Focus Trapping**:
   * Open Quick View or Cart Drawer using keyboard navigation (`Enter` / `Space`).
   * Press `Tab` repeatedly; focus remains trapped within the modal.
   * Press `Escape`; modal closes immediately and focus is restored.

---

## ☁️ Deployment on Render

This project is configured for deployment on Render as either a **Static Site** or a **Docker Web Service**:

* **Static Site**:
  * Build Command: `npm install && npm run build`
  * Publish Directory: `dist`
* **Docker Web Service**:
  * Render detects `Dockerfile` automatically and binds the exposed Nginx web server.

Refer to [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) for full step-by-step instructions.

---

## 📄 License & Credits
Developed by **CHITTURI DOLA SATYA SIVA SHANKAR BABA** ([@chdsssbaba](https://github.com/chdsssbaba)).
Data provided by [FakeStore API](https://fakestoreapi.com/).
