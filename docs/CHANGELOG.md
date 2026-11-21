# Changelog

All notable development progress and milestones for AuraStore.

---

## [1.0.0] - 2026-11-21

### Added
- Multi-stage Dockerfile and Docker Compose configuration for production Nginx serving.
- Nginx configuration with gzip compression and Single Page Application fallback routing (`try_files $uri $uri/ /index.html;`).
- Global state management using Zustand with synchronous `localStorage` synchronization under `shopping_cart`.
- Custom `useProducts` hook with automatic `AbortController` cancellation for FakeStore API.
- Reusable `useFocusTrap` accessibility hook ensuring WCAG compliance for active overlays.
- Dynamic responsive Product Grid with skeleton loading states.
- Client-side filtering pipeline (cumulative category, min/max price, search, and sorting).
- Slide-over Shopping Cart drawer with quantity controls, subtotal/grand total calculations, and interactive checkout confetti.
- Quick View product dialog displaying full descriptions and category tags.
- Glassmorphism design system built on Tailwind CSS.
- Complete documentation suite (`ARCHITECTURE.md`, `PROJECT_STRUCTURE.md`, `WORKFLOW.md`, `DEPLOYMENT.md`, `API.md`, `FEATURES.md`, and `README.md`).
