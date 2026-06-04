import { useState } from 'react';
import { getItems, CATEGORIES } from '../store';

export default function SearchScreen({ onItemTap }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const items = getItems();

  const categories = ['All', ...CATEGORIES];

  const filtered = items.filter(item => {
    const matchCat = filter === 'All' || item.category === filter;
    const matchQ = !query || item.name.toLowerCase().includes(query.toLowerCase()) ||
      (item.brand && item.brand.toLowerCase().includes(query.toLowerCase()));
    return matchCat && matchQ;
  });

  return (
    <div className="screen animate-in" style={{ padding: '0' }}>
      {/* Header */}
      <div style={{ padding: '52px 20px 16px' }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 'var(--font-weight)',
          fontSize: '30px',
          letterSpacing: 'var(--letter-spacing)',
          color: 'var(--text)',
          marginBottom: '16px',
        }}>SEARCH</div>

        {/* Search input */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: 'var(--surface)',
          borderRadius: 'var(--card-radius)',
          border: '1px solid var(--border)',
          padding: '4px 16px',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="var(--text-muted)" strokeWidth="2"/>
            <path d="M20 20l-3-3" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Search your saves..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              fontSize: '15px',
              fontFamily: 'var(--font-body)',
              color: 'var(--text)',
              padding: '12px 0',
            }}
          />
          {query && (
            <button onClick={() => setQuery('')} style={{ background: 'none', padding: '4px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Category filter pills */}
      <div style={{
        display: 'flex',
        gap: '8px',
        padding: '0 20px 16px',
        overflowX: 'auto',
        scrollbarWidth: 'none',
      }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '7px 14px',
              borderRadius: '20px',
              fontFamily: 'var(--font-body)',
              fontSize: '12px',
              fontWeight: '600',
              whiteSpace: 'nowrap',
              background: filter === cat ? 'var(--accent)' : 'var(--surface)',
              color: filter === cat ? 'var(--text-invert)' : 'var(--text)',
              border: `1px solid ${filter === cat ? 'var(--accent)' : 'var(--border)'}`,
              transition: 'all 0.2s ease',
              flexShrink: 0,
            }}
          >{cat}</button>
        ))}
      </div>

      {/* Results */}
      {items.length === 0 ? (
        <div style={{
          padding: '60px 40px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-body)',
          fontSize: '14px',
        }}>
          No items saved yet. Tap + to add your first find!
        </div>
      ) : filtered.length === 0 ? (
        <div style={{
          padding: '60px 40px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-body)',
          fontSize: '14px',
        }}>
          No results for "{query}"
        </div>
      ) : (
        <div style={{
          padding: '0 16px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
        }}>
          {filtered.map((item, i) => (
            <button
              key={item.id}
              onClick={() => onItemTap(item)}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--card-radius)',
                overflow: 'hidden',
                padding: 0,
                textAlign: 'left',
                boxShadow: 'var(--shadow)',
                animationDelay: `${i * 0.03}s`,
                animation: 'fadeIn 0.3s ease both',
                transition: 'transform 0.15s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.01)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }}
              />
              <div style={{ padding: '10px' }}>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--font-body)', marginBottom: '2px' }}>
                  {item.category}
                </div>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'var(--text)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  marginBottom: '2px',
                }}>{item.name}</div>
                <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--accent)', fontFamily: 'var(--font-body)' }}>
                  {item.price}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
