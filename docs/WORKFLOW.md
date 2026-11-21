# Application Workflow

This document details the user journey, interaction state machine, and component lifecycle for AuraStore.

---

## 1. User Journey Flowchart

```mermaid
flowchart TD
    Start(["User Lands on AuraStore"]) --> LoadData["Mount App & Fetch Products"]
    LoadData --> CheckStorage{"Check localStorage 'shopping_cart'"}
    CheckStorage -->|Items Found| Hydrate["Hydrate Cart Store with Saved Items"]
    CheckStorage -->|Empty| InitEmpty["Initialize Empty Cart"]
    
    Hydrate --> DisplayGrid["Render Products Grid & Category Sidebar"]
    InitEmpty --> DisplayGrid

    DisplayGrid --> Action{"User Interaction"}
    
    Action -->|Filter/Sort| ApplyFilter["Update Filter State (Category/Price/Sort)"]
    ApplyFilter --> MemoPipeline["Memoized Client-Side Filtering & Sorting"]
    MemoPipeline --> UpdateGrid["Instant Grid Update (No API Refetch)"]
    
    Action -->|Quick View| OpenModal["Open QuickViewModal (Focus Trapped)"]
    OpenModal -->|Press Esc / Close| CloseModal["Close Modal & Restore Focus"]
    OpenModal -->|Add to Cart| AddItem["Dispatch addToCart(product)"]
    
    Action -->|Add to Cart on Card| AddItem
    AddItem --> UpdateStore["Increment quantity or push to store"]
    UpdateStore --> Persist["Write JSON to localStorage ('shopping_cart')"]
    Persist --> UpdateBadge["Update Header Cart Badge Count"]
    
    Action -->|Click Cart Button| OpenCart["Open Slide-over Cart Sidebar (Focus Trapped)"]
    OpenCart --> AdjustQty["Modify Item Quantities (+ / - / Remove)"]
    AdjustQty --> UpdateStore
    OpenCart --> Checkout["Click Checkout -> Confetti & Success Banner"]
```

---

## 2. Interaction States & Transitions

### A. Data Fetching Lifecycle
1. **Initial Mount**: `loading = true`, `error = null`. Skeleton cards are rendered to prevent layout shift.
2. **Fetch Success**: `loading = false`, raw array stored in memory. Categories dynamically calculated.
3. **Fetch Error**: `error = message`, retry button presented with network failure message.

### B. Shopping Cart Lifecycle
1. **Adding Item**:
   - If item is not in cart: Item added with `quantity: 1`.
   - If item is already in cart: Existing item quantity incremented by 1.
2. **Modifying Item**:
   - `+` increments quantity.
   - `-` decrements quantity. If quantity hits 0, item is deleted automatically.
   - `Trash` icon removes item immediately regardless of count.
3. **Persistence**:
   - Handled via Zustand's reactive subscriber. Any modification serializes the new cart array to `localStorage.setItem('shopping_cart', ...)`.
