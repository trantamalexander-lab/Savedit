import { getItems, getWishlist, isPro, setPro, CATEGORIES } from '../store';

export default function ProfileScreen({ onboarding, theme, onRetakeOnboarding, onUpgrade }) {
  const items = getItems();
  const wishlistIds = getWishlist();
  const pro = isPro();

  function parsePrice(p) {
    if (!p) return 0;
    return parseFloat(p.replace(/[^0-9.]/g, '')) || 0;
  }

  const wishlistItems = items.filter(i => wishlistIds.includes(i.id));
  const wishlistValue = wishlistItems.reduce((s, i) => s + parsePrice(i.price), 0);

  const mostSaved = CATEGORIES.reduce((best, cat) => {
    const count = items.filter(i => i.category === cat).length;
    return count > (best.count || 0) ? { name: cat, count } : best;
  }, {});

  const stats = [
    { label: 'Items Saved', value: items.length },
    { label: 'Wishlist Value', value: `$${wishlistValue.toFixed(0)}` },
    { label: 'Top Category', value: mostSaved.name || '—' },
  ];

  return (
    <div className="screen animate-in" style={{ padding: '0' }}>
      {/* Header */}
      <div style={{
        padding: '52px 24px 0',
        background: 'var(--bg)',
      }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 'var(--font-weight)',
          fontSize: '30px',
          letterSpacing: 'var(--letter-spacing)',
          color: 'var(--text)',
          marginBottom: '24px',
        }}>PROFILE</div>

        {/* Avatar + theme badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '28px',
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'var(--gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="white" opacity="0.9"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.9"/>
            </svg>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 'var(--font-weight)',
                fontSize: '18px',
                letterSpacing: 'var(--letter-spacing)',
                color: 'var(--text)',
              }}>MY WARDROBE</div>
              {pro && <span style={{ fontSize: '14px' }}>👑</span>}
            </div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 10px',
              background: 'var(--accent)',
              borderRadius: '20px',
            }}>
              <span style={{
                fontSize: '11px',
                fontWeight: '700',
                color: 'var(--text-invert)',
                fontFamily: 'var(--font-body)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}>{theme?.name || 'Classic'}</span>
            </div>
          </div>
        </div>

        {/* Onboarding answers */}
        {onboarding && (
          <div style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '24px',
          }}>
            {onboarding.age && <Tag label={onboarding.age} />}
            {onboarding.gender && <Tag label={onboarding.gender} />}
            {onboarding.style && onboarding.style !== 'skip' && <Tag label={onboarding.style} accent />}
          </div>
        )}
      </div>

      {/* Stats */}
      <div style={{
        margin: '0 20px 20px',
        background: 'var(--surface)',
        borderRadius: 'var(--card-radius)',
        border: '1px solid var(--border)',
        overflow: 'hidden',
      }}>
        {stats.map((s, i) => (
          <div
            key={s.label}
            style={{
              padding: '16px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: i < stats.length - 1 ? '1px solid var(--border)' : 'none',
            }}
          >
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>{s.label}</div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 'var(--font-weight)',
              fontSize: '16px',
              letterSpacing: 'var(--letter-spacing)',
              color: 'var(--text)',
            }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Plan */}
      <div style={{
        margin: '0 20px 20px',
        padding: '20px',
        background: pro ? 'var(--gradient)' : 'var(--surface)',
        borderRadius: 'var(--card-radius)',
        border: pro ? 'none' : '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 'var(--font-weight)',
              fontSize: '16px',
              letterSpacing: 'var(--letter-spacing)',
              color: pro ? 'white' : 'var(--text)',
              marginBottom: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              {pro ? '👑 PRO PLAN' : 'FREE PLAN'}
            </div>
            <div style={{
              fontSize: '12px',
              color: pro ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)',
              fontFamily: 'var(--font-body)',
            }}>
              {pro ? 'Unlimited saves • All features' : `${items.length}/30 items used`}
            </div>
          </div>
          {!pro && (
            <button
              onClick={onUpgrade}
              style={{
                padding: '8px 16px',
                borderRadius: 'var(--card-radius)',
                background: 'var(--gradient)',
                color: 'white',
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                fontWeight: '700',
                flexShrink: 0,
              }}
            >Upgrade</button>
          )}
        </div>
      </div>

      {/* Actions */}
      <div style={{ margin: '0 20px 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <button
          onClick={onRetakeOnboarding}
          style={{
            padding: '16px',
            borderRadius: 'var(--card-radius)',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            fontWeight: '600',
            color: 'var(--text)',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 3a9 9 0 11-6.36 2.64" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
            <path d="M3 3v6h6" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Retake Style Quiz
        </button>
      </div>

      <div style={{ height: '16px' }} />
    </div>
  );
}

function Tag({ label, accent }) {
  return (
    <div style={{
      padding: '4px 12px',
      borderRadius: '20px',
      background: accent ? 'var(--accent)' : 'var(--surface)',
      border: `1px solid ${accent ? 'var(--accent)' : 'var(--border)'}`,
      fontSize: '12px',
      fontWeight: '600',
      color: accent ? 'var(--text-invert)' : 'var(--text-muted)',
      fontFamily: 'var(--font-body)',
    }}>{label}</div>
  );
}
