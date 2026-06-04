import { useState } from 'react';
import { deleteItem, updateItem, getWishlist, toggleWishlist, CATEGORIES } from '../store';

export default function ItemDetailScreen({ item, onBack, onDelete }) {
  const wishlist = getWishlist();
  const [inWishlist, setInWishlist] = useState(wishlist.includes(item.id));
  const [showMove, setShowMove] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  function handleToggleWishlist() {
    const isNow = toggleWishlist(item.id);
    setInWishlist(isNow);
    updateItem(item.id, { inWishlist: isNow });
  }

  function handleMove(cat) {
    updateItem(item.id, { category: cat });
    setShowMove(false);
    onBack();
  }

  function handleDelete() {
    deleteItem(item.id);
    onDelete();
  }

  return (
    <div className="screen animate-in" style={{ padding: 0, position: 'relative' }}>
      {/* Hero image */}
      <div style={{ position: 'relative' }}>
        <img
          src={item.image}
          alt={item.name}
          style={{ width: '100%', height: '360px', objectFit: 'cover', display: 'block' }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, transparent 50%)',
        }} />
        {/* Back button */}
        <button
          onClick={onBack}
          style={{
            position: 'absolute',
            top: '52px',
            left: '20px',
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M12 5l-7 7 7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        {/* More options */}
        <button
          onClick={() => setShowDelete(true)}
          style={{
            position: 'absolute',
            top: '52px',
            right: '20px',
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="5" cy="12" r="1.5" fill="white"/>
            <circle cx="12" cy="12" r="1.5" fill="white"/>
            <circle cx="19" cy="12" r="1.5" fill="white"/>
          </svg>
        </button>
      </div>

      {/* Product info */}
      <div style={{ padding: '24px 20px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '8px',
        }}>
          <div style={{ flex: 1, paddingRight: '16px' }}>
            {item.brand && (
              <div style={{
                fontSize: '11px',
                fontWeight: '600',
                letterSpacing: '0.1em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-body)',
                marginBottom: '4px',
              }}>{item.brand}</div>
            )}
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 'var(--font-weight)',
              fontSize: '22px',
              letterSpacing: 'var(--letter-spacing)',
              color: 'var(--text)',
              lineHeight: 1.2,
            }}>{item.name.toUpperCase()}</div>
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 'var(--font-weight)',
            fontSize: '24px',
            letterSpacing: 'var(--letter-spacing)',
            color: 'var(--accent)',
            flexShrink: 0,
          }}>{item.price}</div>
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '4px 12px',
          background: 'var(--surface)',
          borderRadius: '20px',
          border: '1px solid var(--border)',
          marginBottom: '28px',
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" stroke="var(--text-muted)" strokeWidth="2"/>
            <path d="M16 3H8l-2 4h12l-2-4z" stroke="var(--text-muted)" strokeWidth="2" strokeLinejoin="round"/>
          </svg>
          <span style={{ fontSize: '12px', fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}>
            {item.category}
          </span>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Wishlist toggle */}
          <button
            onClick={handleToggleWishlist}
            style={{
              width: '100%',
              padding: '16px',
              borderRadius: 'var(--card-radius)',
              background: inWishlist ? 'var(--gradient)' : 'var(--surface)',
              border: inWishlist ? 'none' : '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              fontFamily: 'var(--font-display)',
              fontWeight: 'var(--font-weight)',
              fontSize: '14px',
              letterSpacing: 'var(--letter-spacing)',
              color: inWishlist ? 'white' : 'var(--text)',
              transition: 'all 0.25s ease',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill={inWishlist ? 'white' : 'none'}>
              <path d="M12 21C12 21 3 14.5 3 8.5C3 6 5 4 7.5 4C9.24 4 10.91 5.1 12 6.5C13.09 5.1 14.76 4 16.5 4C19 4 21 6 21 8.5C21 14.5 12 21 12 21Z"
                stroke={inWishlist ? 'white' : 'var(--text)'} strokeWidth="2" strokeLinejoin="round"/>
            </svg>
            {inWishlist ? 'IN WISHLIST' : 'ADD TO WISHLIST'}
          </button>

          {/* View product */}
          {item.link && (
            <button
              onClick={() => window.open(item.link, '_blank')}
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: 'var(--card-radius)',
                background: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                fontFamily: 'var(--font-display)',
                fontWeight: 'var(--font-weight)',
                fontSize: '14px',
                letterSpacing: 'var(--letter-spacing)',
                color: 'var(--text-invert)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" stroke="var(--text-invert)" strokeWidth="2" strokeLinecap="round"/>
                <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke="var(--text-invert)" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              VIEW PRODUCT
            </button>
          )}

          {/* Move category */}
          <button
            onClick={() => setShowMove(true)}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: 'var(--card-radius)',
              background: 'none',
              border: '1px solid var(--border)',
              fontFamily: 'var(--font-body)',
              fontSize: '13px',
              fontWeight: '600',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Move to Category
          </button>
        </div>
      </div>

      {/* Move modal */}
      {showMove && (
        <BottomSheet onClose={() => setShowMove(false)} title="MOVE TO">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => handleMove(cat)}
                style={{
                  padding: '14px 16px',
                  borderRadius: 'var(--card-radius)',
                  background: cat === item.category ? 'var(--accent)' : 'var(--surface)',
                  border: `1px solid ${cat === item.category ? 'var(--accent)' : 'var(--border)'}`,
                  color: cat === item.category ? 'var(--text-invert)' : 'var(--text)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  fontWeight: '600',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                {cat}
                {cat === item.category && <span style={{ fontSize: '12px', opacity: 0.8 }}>Current</span>}
              </button>
            ))}
          </div>
        </BottomSheet>
      )}

      {/* Delete modal */}
      {showDelete && (
        <BottomSheet onClose={() => setShowDelete(false)} title="OPTIONS">
          <button
            onClick={handleDelete}
            style={{
              width: '100%',
              padding: '16px',
              borderRadius: 'var(--card-radius)',
              background: 'none',
              border: '1px solid #e53935',
              color: '#e53935',
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="#e53935" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Delete Item
          </button>
        </BottomSheet>
      )}
    </div>
  );
}

function BottomSheet({ onClose, title, children }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.6)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        zIndex: 200,
        animation: 'fadeIn 0.2s ease both',
      }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '390px',
          background: 'var(--surface)',
          borderRadius: '20px 20px 0 0',
          padding: '20px 20px 40px',
          animation: 'slideUp 0.3s ease both',
        }}
      >
        <div style={{
          width: '36px',
          height: '4px',
          background: 'var(--border)',
          borderRadius: '2px',
          margin: '0 auto 20px',
        }} />
        <div style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 'var(--font-weight)',
          fontSize: '14px',
          letterSpacing: 'var(--letter-spacing)',
          color: 'var(--text-muted)',
          marginBottom: '16px',
        }}>{title}</div>
        {children}
      </div>
    </div>
  );
}
