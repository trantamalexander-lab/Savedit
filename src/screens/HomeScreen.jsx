import { CATEGORIES, CATEGORY_IMAGES, getItems } from '../store';

export default function HomeScreen({ onCategoryTap, theme }) {
  const items = getItems();

  const countFor = cat => items.filter(i => i.category === cat).length;

  return (
    <div className="screen animate-in" style={{ padding: '0' }}>
      {/* Header */}
      <div style={{
        padding: '52px 24px 24px',
        background: 'var(--bg)',
      }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 'var(--font-weight)',
          fontSize: '36px',
          letterSpacing: 'var(--letter-spacing)',
          color: 'var(--accent)',
          lineHeight: 1,
          marginBottom: '4px',
        }}>SAVEDIT</div>
        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: '13px',
          color: 'var(--text-muted)',
          letterSpacing: '0.05em',
          fontWeight: '400',
        }}>{theme?.tagline || 'Your Wardrobe Wishlist'}</div>
      </div>

      {/* Stats bar */}
      <div style={{
        margin: '0 24px 24px',
        padding: '14px 20px',
        background: 'var(--surface)',
        borderRadius: 'var(--card-radius)',
        display: 'flex',
        gap: '24px',
        border: '1px solid var(--border)',
      }}>
        <Stat label="Saved" value={items.length} />
        <div style={{ width: '1px', background: 'var(--border)' }} />
        <Stat label="Categories" value={CATEGORIES.filter(c => countFor(c) > 0).length} />
        <div style={{ width: '1px', background: 'var(--border)' }} />
        <Stat label="Wishlist" value={items.filter(i => i.inWishlist).length} />
      </div>

      {/* Category grid */}
      <div style={{
        padding: '0 16px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px',
      }}>
        {CATEGORIES.map((cat, i) => (
          <CategoryTile
            key={cat}
            name={cat}
            count={countFor(cat)}
            image={CATEGORY_IMAGES[cat]}
            delay={i * 0.05}
            onClick={() => onCategoryTap(cat)}
          />
        ))}
      </div>

      <div style={{ height: '24px' }} />
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div style={{ flex: 1, textAlign: 'center' }}>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 'var(--font-weight)',
        fontSize: '22px',
        color: 'var(--text)',
        letterSpacing: 'var(--letter-spacing)',
        lineHeight: 1,
      }}>{value}</div>
      <div style={{
        fontSize: '11px',
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-body)',
        marginTop: '2px',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
      }}>{label}</div>
    </div>
  );
}

function CategoryTile({ name, count, image, delay, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'relative',
        aspectRatio: '1 / 1.1',
        borderRadius: 'var(--card-radius)',
        overflow: 'hidden',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        boxShadow: 'var(--shadow)',
        animationDelay: `${delay}s`,
        animation: 'fadeIn 0.4s ease both',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'scale(1.02)';
        e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.2)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = 'var(--shadow)';
      }}
    >
      <img
        src={image}
        alt={name}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        loading="lazy"
      />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'var(--tile-gradient)',
      }} />
      {/* Count badge */}
      {count > 0 && (
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'var(--accent)',
          color: 'var(--text-invert)',
          borderRadius: '20px',
          padding: '2px 8px',
          fontSize: '11px',
          fontWeight: '700',
          fontFamily: 'var(--font-body)',
        }}>{count}</div>
      )}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '12px',
      }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 'var(--font-weight)',
          fontSize: '16px',
          letterSpacing: 'var(--letter-spacing)',
          color: '#ffffff',
          textShadow: '0 1px 4px rgba(0,0,0,0.5)',
        }}>{name.toUpperCase()}</div>
        <div style={{
          fontSize: '11px',
          color: 'rgba(255,255,255,0.7)',
          fontFamily: 'var(--font-body)',
          marginTop: '1px',
        }}>{count} {count === 1 ? 'item' : 'items'}</div>
      </div>
    </button>
  );
}
