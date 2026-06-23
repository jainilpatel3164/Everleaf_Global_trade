import React, { useState, useEffect, useCallback } from 'react';
import api from '../api/axios.js';
import ProductCard from '../components/ProductCard.jsx';
import { Spinner, EmptyState, PageHeader } from '../components/UI.jsx';

const CATEGORIES = ['All', 'Home Textiles', 'Apparel & Fabrics', 'Spices & Agro', 'Engineering', 'Chemicals', 'Leather Goods', 'Handicrafts', 'General'];

export default function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12 };
      if (q) params.q = q;
      if (category && category !== 'All') params.category = category;
      if (maxPrice) params.maxPrice = maxPrice;
      const res = await api.get('/products', { params });
      setProducts(res.data.products);
      setTotal(res.data.total);
      setPages(res.data.pages);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [q, category, maxPrice, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleSearch = (e) => {
    e.preventDefault();
    setQ(searchInput);
    setPage(1);
  };

  const handleCategory = (cat) => {
    setCategory(cat === 'All' ? '' : cat);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Product Catalog" subtitle={`${total} export-ready products from verified Indian suppliers`} />

      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          className="input flex-1"
          placeholder="Search products, categories, descriptions…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <input
          className="input w-36"
          type="number"
          placeholder="Max price (USD)"
          value={maxPrice}
          onChange={(e) => { setMaxPrice(e.target.value); setPage(1); }}
        />
        <button type="submit" className="btn-primary px-5">Search</button>
      </form>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = cat === 'All' ? !category : category === cat;
          return (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                active ? 'border-navy-900 bg-navy-900 text-white' : 'border-navy-900/15 bg-white text-navy-700 hover:border-navy-900/30'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Spinner /></div>
      ) : products.length === 0 ? (
        <EmptyState icon="🔍" title="No products found" desc="Try adjusting your search or removing filters." />
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
          {pages > 1 && (
            <div className="flex justify-center gap-2 pt-4">
              <button className="btn-outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>← Prev</button>
              <span className="flex items-center px-3 text-sm text-navy-700/60">Page {page} of {pages}</span>
              <button className="btn-outline" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
