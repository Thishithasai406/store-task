import { useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';

function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const data = await fetchProducts();
        if (mounted) setProducts(data);
      } catch (err) {
        if (mounted) setError('Failed to load products.');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading)
    return (
      <section className="info-card">
        <h2>Products</h2>
        <p>Loading products…</p>
      </section>
    );

  if (error)
    return (
      <section className="info-card">
        <h2>Products</h2>
        <p>{error}</p>
      </section>
    );

  return (
    <section className="info-card">
      <h2>Products</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image} alt={p.title} />
            <h3>{p.title}</h3>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Product;
