# Features & Functional Requirements Specification

This document inventories all user features and contracts implemented in AuraStore.

---

## Feature Matrix

| ID | Feature | Implementation | WCAG / Verification |
|---|---|---|---|
| F-01 | REST API Integration | `useProducts` hook fetches FakeStore API on mount | Handles loading spinner, error states, and unmount cleanup |
| F-02 | Responsive Product Grid | CSS Grid with 1 col (mobile), 2-3 col (tablet), 4 col (desktop) | Tested on mobile (375px), tablet (768px), desktop (1440px) |
| F-03 | Product Details Card | Image, title, formatted price, rating stars, and Add to Cart button | Truncated titles, semantic HTML `<article>` |
| F-04 | Client-side Pagination | Dynamic 8-item chunks per page with Prev, Next & numerical buttons | Buttons disabled on page boundaries |
| F-05 | Category Filter | Radio group generated dynamically from product array | Immediate cumulative filtering with price filter |
| F-06 | Price Range Filter | Min/Max input fields for immediate boundary filtering | Handles numeric inputs and resets gracefully |
| F-07 | Catalog Sorting | Default, Price Low-High, Price High-Low, Rating High-Low | Pure non-mutating copy-sort algorithm via `[...array].sort()` |
| F-08 | Global Cart State | Centralized Zustand store with atomic subscribers | Prevents prop drilling and unneeded component re-renders |
| F-09 | Duplicate Item Logic | Adding existing item increments quantity rather than duplicating | Verified in cart state unit tests |
| F-10 | Cart Slide-over Drawer | Fixed position drawer with backdrop and smooth transition | Item list, subtotal, grand total calculation |
| F-11 | Quantity Management | `+` and `-` controls for every cart item | Removing to 0 deletes item; dedicated trash button provided |
| F-12 | LocalStorage Persistence | Serializes and hydrates under key `shopping_cart` | Persists across browser refreshes and tab reopens |
| F-13 | Quick View Modal | Displays full description, high-res image, and value badges | Triggered from card overlay; closes with backdrop or X |
| F-14 | Focus Trapping | Custom `useFocusTrap` hook traps Tab navigation inside overlays | Prevents tab traversal to blurred background elements |
| F-15 | Escape Key Handling | Modals and drawers dismiss automatically upon pressing `Escape` | Body scroll locked while overlay is active |
| F-16 | Docker & Nginx Setup | Multi-stage build (Node 20 -> Nginx Alpine) | Port 8080 mapping and SPA fallback configured |
