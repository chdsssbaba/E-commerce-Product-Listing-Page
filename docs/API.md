# REST API Specification

AuraStore integrates with the external FakeStore REST API to fetch live catalog data.

---

## Endpoint Details

### Get All Products
- **URL**: `GET https://fakestoreapi.com/products`
- **Authentication**: None (Public)
- **Response Format**: `application/json`

### Data Schema
```json
[
  {
    "id": 1,
    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    "price": 109.95,
    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    "rating": {
      "rate": 3.9,
      "count": 120
    }
  }
]
```

---

## Client Integration & Error Handling

- **Hook**: Handled by `src/hooks/useProducts.js`.
- **Abort Controller**: Uses `AbortController` signal to cleanly cancel pending HTTP requests on component unmount, preventing memory leaks and StrictMode duplicate state updates.
- **Resilience**: Displays a dedicated error banner with a retry button if the request fails or times out.
