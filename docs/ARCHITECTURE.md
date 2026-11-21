# Architecture Overview

This document provides technical details of the architectural choices, data flow models, and state management strategies implemented in the AuraStore application.

---

## 1. Unidirectional Data Flow

The application follows a strict unidirectional data flow to ensure predictable UI updates and eliminate state race conditions.

```mermaid
flowchart TD
    subgraph REST_API ["External API"]
        API["FakeStore REST API (/products)"]
    end

    subgraph State_Layer ["State Management Layer"]
        Store["Zustand Global Store"]
        Storage[("Browser localStorage ('shopping_cart')")]
        Store <-->|Auto Subscribe & Hydrate| Storage
    end

    subgraph Component_Tree ["React Component Hierarchy"]
        App["App Container"]
        Header["Header & Cart Counter"]
        FilterSidebar["Filter & Sort Controls"]
        Grid["Product Grid"]
        Card["Product Card"]
        QuickModal["Quick View Dialog"]
        CartDrawer["Cart Slide-over Drawer"]

        App --> Header
        App --> FilterSidebar
        App --> Grid
        Grid --> Card
        App --> QuickModal
        App --> CartDrawer
    end

    API -->|useProducts Hook Fetch & Cache| App
    Card -.->|Dispatch Add To Cart| Store
    CartDrawer <-->|Read & Mutate Items| Store
    Header <-->|Read Cart Count| Store
    QuickModal <-->|Read Product & Add| Store
```

---

## 2. Global State Store Architecture

A lightweight, zero-boilerplate **Zustand** store is chosen over Redux Toolkit or Prop Drilling for the following reasons:
1. **Zero Provider Wrapping**: No unnecessary re-renders of the root application component when cart state mutates.
2. **Synchronous Initialization**: Reads directly from `localStorage.getItem('shopping_cart')` during initial bundle load to prevent hydration flashes or cart flickering.
3. **Atomic Subscriptions**: Components subscribe strictly to the slice of state they require (e.g., `useStore(state => state.cart.length)`).

### Cart State Schema:
```typescript
interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
}

interface CartStore {
  cart: CartItem[];
  isCartOpen: boolean;
  quickViewProduct: Product | null;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, newQuantity: number) => void;
  clearCart: () => void;
  setIsCartOpen: (isOpen: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
}
```

---

## 3. Data Processing & Memoization Pipeline

Filtering and sorting arrays of items on the client requires strict performance safeguards to prevent UI lockup.

```mermaid
flowchart LR
    Raw["Raw Products (20 items)"] --> Cat["1. Category Filter"]
    Cat --> Price["2. Price Range Filter"]
    Price --> Search["3. Search Filter"]
    Search --> Sort["4. Sorting Algorithm"]
    Sort --> Paginate["5. Pagination Chunking"]
    Paginate --> Render["Render Current 8 Items"]
```

All five stages are wrapped inside a master `useMemo` block with dependencies `[products, selectedCategory, minPrice, maxPrice, searchTerm, sortOrder]`. This guarantees that opening/closing modals, sliding the cart drawer, or typing elsewhere will never trigger expensive recalculations.
