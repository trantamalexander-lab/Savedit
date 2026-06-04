import { getItems, getWishlist, toggleWishlist, updateItem } from '../store';
import { useState } from 'react';

export default function WishlistScreen({ onItemTap }) {
  const allItems = getItems();
  const wishlistIds = getWishlist();
  const [removed, setRemoved] = useState([]);

  const wishlistItems = allItems.filter(i => wishlistIds.includes(i.id) && !removed.includes(i.id));

  function parsePrice(p) {
    if (!p) return 0;
    return parseFloat(p.replace(/[^0-9.]/g, '')) || 0;
  }

  const total = wishlistItems.reduce((sum, i) => sum + parsePrice(i.price), 0);

  function handleRemove(id) {
    toggleWishlist(id);
    updateItem(id, { inWishlist: false });
    setRemoved(r => [...r, id]);
  }

  return (
    <div className="screen animate-in" style={{ padding: '0' }}>
      {/* Header */}
      <div style={{ padding: '52px 24px 20px' }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 'var(--font-weight)',
          fontSize: '30px',
          letterSpacing: 'var(--letter-spacing)',
          color: 'var(--text)',
          marginBottom: '4px',
        }}>WISHLIST</div>
        <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>
          Things you actually want
        </div>
      </div>

      {wishlistItems.length > 0 && (
        <div style={{
          margin: '0 20px 20px',
          padding: '16px 20px',
          background: 'var(--gradient)',
          borderRadius: 'var(--card-radius)',
        }}>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-body)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '2px' }}>
            Total Estimated Cost
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 'var(--font-weight)',
            fontSize: '28px',
            letterSpacing: 'var(--letter-spacing)',
            color: 'white',
          }}>${total.toFixed(2)}</div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-body)', marginTop: '2px' }}>
            {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'}
          </div>
        </div>
      )}

      {wishlistItems.length === 0 ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '80px 40px',
          gap: '16px',
          textAlign: 'center',
        }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'var(--surface)',
            border: '2px dashed var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M12 21C12 21 3 14.5 3 8.5C3 6 5 4 7.5 4C9.24 4 10.91 5.1 12 6.5C13.09 5.1 14.76 4 16.5 4C19 4 21 6 21 8.5C21 14.5 12 21 12 21Z"
                stroke="var(--border)" strokeWidth="2"/>
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-body)', fontWeight: '600', color: 'var(--text)', marginBottom: '4px' }}>
              Your wishlist is empty
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>
              Tap the heart on any item to add it here
            </div>
          </div>
        </div>
      ) : (
        <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {wishlistItems.map((item, i) => (
            <WishlistRow
              key={item.id}
              item={item}
              delay={i * 0.05}
              onTap={() => onItemTap(item)}
              onRemove={() => handleRemove(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function WishlistRow({ item, delay, onTap, onRemove }) {
  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--card-radius)',
        display: 'flex',
        gap: '14px',
        overflow: 'hidden',
        boxShadow: 'var(--shadow)',
        animationDelay: `${delay}s`,
        animation: 'fadeIn 0.4s ease both',
        transition: 'transform 0.15s ease',
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.01)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      <button onClick={onTap} style={{ display: 'flex', flex: 1, gap: '14px', background: 'none', padding: '12px', textAlign: 'left' }}>
        <img
          src={item.image}
          alt={item.name}
          style={{ width: '72px', height: '72px', objectFit: 'cover', borderRadius: 'calc(var(--card-radius) - 4px)', flexShrink: 0 }}
        />
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '3px' }}>
          {item.brand && (
            <div style={{ fontSize: '10px', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
              {item.brand}
            </div>
          )}
          <div style={{
            fontFamily: 'var(--font-body)',
            fontSize: '13px',
            fontWeight: '600',
            color: 'var(--text)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>{item.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: '700', color: 'var(--accent)' }}>
              {item.price}
            </span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>
              {item.category}
            </span>
          </div>
        </div>
      </button>
      <button
        onClick={onRemove}
        style={{
          padding: '0 16px',
          background: 'none',
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderLeft: '1px solid var(--border)',
          flexShrink: 0,
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 21C12 21 3 14.5 3 8.5C3 6 5 4 7.5 4C9.24 4 10.91 5.1 12 6.5C13.09 5.1 14.76 4 16.5 4C19 4 21 6 21 8.5C21 14.5 12 21 12 21Z"
            fill="#ff3366" stroke="#ff3366" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}
