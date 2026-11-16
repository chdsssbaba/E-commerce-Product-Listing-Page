import { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'https://fakestoreapi.com/products';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(API_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch products: ${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') {
          return;
        }
        console.error('Error fetching products:', err);
        setError(err.message || 'Something went wrong fetching products');
        setLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, []);

  return { products, loading, error, refetch: () => setLoading(true) };
}
