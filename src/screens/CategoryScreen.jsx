import { useState } from 'react';
import { getItems, deleteItem, getWishlist, toggleWishlist } from '../store';

export default function CategoryScreen({ category, onBack, onItemTap, refreshKey }) {
  const items = getItems().filter(i => i.category === category);
  const wishlist = getWishlist();
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [longPressTimer, setLongPressTimer] = useState(null);

  function handleLongPress(id) {
    setConfirmDelete(id);
  }

  function startLongPress(id) {
    const t = setTimeout(() => handleLongPress(id), 500);
    setLongPressTimer(t);
  }

  function cancelLongPress() {
    if (longPressTimer) clearTimeout(longPressTimer);
  }

  function doDelete(id) {
    deleteItem(id);
    setConfirmDelete(null);
  }

  return (
    <div className="screen animate-in" style={{ padding: 0 }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '52px 20px 20px',
        gap: '12px',
      }}>
        <button onClick={onBack} style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '50%',
          width: '38px',
          height: '38px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M12 5l-7 7 7 7" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 'var(--font-weight)',
            fontSize: '22px',
            letterSpacing: 'var(--letter-spacing)',
            color: 'var(--text)',
          }}>{category.toUpperCase()}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{items.length} {items.length === 1 ? 'item' : 'items'} saved</div>
        </div>
      </div>

      {items.length === 0 ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px 40px',
          gap: '16px',
          textAlign: 'center',
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'var(--surface)',
            border: '2px dashed var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)', fontSize: '14px' }}>
            Nothing here yet.<br/>Add your first {category.toLowerCase()} item!
          </div>
        </div>
      ) : (
        <div style={{
          padding: '0 16px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
        }}>
          {items.map((item, i) => (
            <ItemCard
              key={item.id}
              item={item}
              inWishlist={wishlist.includes(item.id)}
              delay={i * 0.04}
              onTap={() => onItemTap(item)}
              onLongPressStart={() => startLongPress(item.id)}
              onLongPressEnd={cancelLongPress}
            />
          ))}
        </div>
      )}

      {/* Delete confirmation modal */}
      {confirmDelete && (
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
          onClick={() => setConfirmDelete(null)}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '390px',
              background: 'var(--surface)',
              borderRadius: '20px 20px 0 0',
              padding: '24px 20px 40px',
              animation: 'slideUp 0.3s ease both',
            }}
          >
            <div style={{
              width: '36px',
              height: '4px',
              background: 'var(--border)',
              borderRadius: '2px',
              margin: '0 auto 24px',
            }} />
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 'var(--font-weight)',
              fontSize: '18px',
              letterSpacing: 'var(--letter-spacing)',
              color: 'var(--text)',
              marginBottom: '8px',
            }}>DELETE ITEM?</div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>
              This can't be undone.
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setConfirmDelete(null)}
                style={{
                  flex: 1,
                  padding: '14px',
                  borderRadius: 'var(--card-radius)',
                  background: 'var(--surface-alt)',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  fontWeight: '600',
                  border: '1px solid var(--border)',
                }}
              >Cancel</button>
              <button
                onClick={() => doDelete(confirmDelete)}
                style={{
                  flex: 1,
                  padding: '14px',
                  borderRadius: 'var(--card-radius)',
                  background: '#e53935',
                  color: 'white',
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  fontWeight: '600',
                }}
              >Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ItemCard({ item, inWishlist, delay, onTap, onLongPressStart, onLongPressEnd }) {
  return (
    <button
      onClick={onTap}
      onMouseDown={onLongPressStart}
      onMouseUp={onLongPressEnd}
      onMouseLeave={onLongPressEnd}
      onTouchStart={onLongPressStart}
      onTouchEnd={onLongPressEnd}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--card-radius)',
        overflow: 'hidden',
        padding: 0,
        textAlign: 'left',
        boxShadow: 'var(--shadow)',
        animationDelay: `${delay}s`,
        animation: 'fadeIn 0.4s ease both',
        transition: 'transform 0.15s ease',
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.01)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{ position: 'relative' }}>
        <img
          src={item.image}
          alt={item.name}
          style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }}
          loading="lazy"
        />
        {inWishlist && (
          <div style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            width: '26px',
            height: '26px',
            borderRadius: '50%',
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#ff3366">
              <path d="M12 21C12 21 3 14.5 3 8.5C3 6 5 4 7.5 4C9.24 4 10.91 5.1 12 6.5C13.09 5.1 14.76 4 16.5 4C19 4 21 6 21 8.5C21 14.5 12 21 12 21Z"/>
            </svg>
          </div>
        )}
        {item.link && (
          <div style={{
            position: 'absolute',
            bottom: '8px',
            right: '8px',
            width: '26px',
            height: '26px',
            borderRadius: '50%',
            background: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" stroke="var(--text-invert)" strokeWidth="2" strokeLinecap="round"/>
              <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke="var(--text-invert)" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
        )}
      </div>
      <div style={{ padding: '10px' }}>
        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: '12px',
          fontWeight: '600',
          color: 'var(--text)',
          marginBottom: '2px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>{item.name}</div>
        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: '13px',
          fontWeight: '700',
          color: 'var(--accent)',
        }}>{item.price}</div>
      </div>
    </button>
  );
}
