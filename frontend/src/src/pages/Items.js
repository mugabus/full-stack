import React, { useEffect, useState, useCallback } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';

import '../styles/Items.css';


function Items() {
  const { fetchItems } = useData();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [limit] = useState(50);

  const loadItems = useCallback(async () => {
    setLoading(true);
    let cancelled = false;
    try {
      const data = await fetchItems({ q, page, limit });
      if (!cancelled) setItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      if (!cancelled) setLoading(false);
    }
    return () => { cancelled = true; };
  }, [fetchItems, q, page, limit]);

  useEffect(() => {
    const cancelFn = loadItems();
    return () => {
      if (cancelFn && typeof cancelFn === 'function') cancelFn();
    };
  }, [loadItems]);

  const renderItem = (item) => (
    <div key={item.id} className="item-card">
      <Link to={`/items/${item.id}`} className="item-link">{item.name}</Link>
    </div>
  );

  return (
    <div className="items-container">
      <input
        type="text"
        placeholder="Search items..."
        value={q}
        onChange={(e) => { setQ(e.target.value); setPage(1); }}
        className="search-input"
        aria-label="Search items"
      />

      {loading ? (
        <div className="skeleton-container">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="skeleton-item" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <p className="no-items">No items found.</p>
      ) : (
        <div className="items-list">
          {items.map(renderItem)}
        </div>
      )}

      <div className="pagination">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        >
          Previous
        </button>
        <span>Page {page}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={items.length < limit}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Items;
