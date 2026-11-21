# Project Structure

This document outlines the directory structure and role of every core file within the repository.

---

```text
Build a React E-commerce Product Listing Page with Shopping Cart/
├── docs/                             # Project documentation
│   ├── ARCHITECTURE.md               # Architecture & state patterns
│   ├── PROJECT_STRUCTURE.md          # File & folder index
│   ├── WORKFLOW.md                   # User flow & lifecycle
│   ├── DEPLOYMENT.md                 # Docker & Render deployment manual
│   ├── FEATURES.md                   # Complete functional inventory
│   ├── CHANGELOG.md                  # Development history & versions
│   └── API.md                        # External API specifications
├── public/                           # Static assets served as-is
├── src/                              # Application source code
│   ├── components/                   # Modular React UI components
│   │   ├── CartSidebar.jsx           # Slide-out drawer with cart manipulation
│   │   ├── FilterSidebar.jsx         # Category, price slider & sorting inputs
│   │   ├── Header.jsx                # Glassmorphism navigation bar & cart badge
│   │   ├── Pagination.jsx            # Dynamic chunked page navigator
│   │   ├── ProductCard.jsx           # Responsive card with image, price & rating
│   │   ├── ProductGrid.jsx           # Multi-column grid with loading skeletons
│   │   └── QuickViewModal.jsx        # Accessible popup with full descriptions
│   ├── hooks/                        # Custom reusable React hooks
│   │   ├── useFocusTrap.js           # WCAG focus trap & Escape key management
│   │   └── useProducts.js            # REST API fetching with AbortController
│   ├── store/                        # Global state management
│   │   └── useStore.js               # Centralized Zustand store & localStorage sync
│   ├── App.jsx                       # Master page coordinator & memo pipeline
│   ├── index.css                     # Tailwind v4 import & custom glass styles
│   └── main.jsx                      # Vite React root bootstrap
├── .env.example                      # Environment variables template
├── .gitignore                        # Git exclusion rules
├── Dockerfile                        # Multi-stage production container definition
├── docker-compose.yml                # Docker compose orchestration (8080:80)
├── index.html                        # HTML entry point with metadata
├── nginx.conf                        # Nginx web server config with SPA fallback
├── package.json                      # Project dependencies and npm scripts
├── README.md                         # Primary project documentation
└── vite.config.js                    # Vite bundler configuration
```

---

## Component Separation of Concerns

* **Presentational vs Stateful**: Components like `ProductCard`, `ProductGrid`, and `Pagination` receive straightforward props or atomic store hooks to remain decoupled and testable.
* **Side-Effect Isolation**: REST calls are cleanly encapsulated inside `useProducts.js` with complete abort signals. Focus and keyboard management are modularized into `useFocusTrap.js`.
