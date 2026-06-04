import { setPro, FREE_LIMIT } from '../store';

export default function PaywallModal({ onClose, onUpgrade }) {
  function handleSubscribe() {
    setPro(true);
    onUpgrade();
    onClose();
  }

  const features = [
    { icon: '∞', text: 'Unlimited saves' },
    { icon: '📉', text: 'Price drop alerts' },
    { icon: '👗', text: 'Outfit builder' },
    { icon: '🎨', text: 'Exclusive themes' },
    { icon: '👑', text: 'Pro badge' },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.75)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        zIndex: 300,
        animation: 'fadeIn 0.25s ease both',
      }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '390px',
          background: 'var(--bg)',
          borderRadius: '24px 24px 0 0',
          overflow: 'hidden',
          animation: 'slideUp 0.35s ease both',
        }}
      >
        {/* Hero */}
        <div style={{
          background: 'var(--gradient)',
          padding: '32px 24px 28px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>👑</div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 'var(--font-weight)',
            fontSize: '28px',
            letterSpacing: 'var(--letter-spacing)',
            color: 'white',
            marginBottom: '6px',
          }}>SAVEDIT PRO</div>
          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.8)', fontFamily: 'var(--font-body)' }}>
            You've hit the {FREE_LIMIT} item limit on the free plan
          </div>
        </div>

        <div style={{ padding: '24px 24px 8px' }}>
          {/* Features */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            {features.map(f => (
              <div key={f.text} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'var(--surface)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px',
                  flexShrink: 0,
                  border: '1px solid var(--border)',
                }}>{f.icon}</div>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: 'var(--text)',
                }}>{f.text}</div>
              </div>
            ))}
          </div>

          {/* Price */}
          <div style={{
            textAlign: 'center',
            marginBottom: '16px',
          }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 'var(--font-weight)',
              fontSize: '36px',
              letterSpacing: 'var(--letter-spacing)',
              color: 'var(--text)',
            }}>$2.99</span>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              color: 'var(--text-muted)',
              marginLeft: '4px',
            }}>/month</span>
          </div>

          {/* Subscribe button */}
          <button
            onClick={handleSubscribe}
            style={{
              width: '100%',
              padding: '18px',
              borderRadius: 'var(--card-radius)',
              background: 'var(--gradient)',
              color: 'white',
              fontFamily: 'var(--font-display)',
              fontWeight: 'var(--font-weight)',
              fontSize: '16px',
              letterSpacing: 'var(--letter-spacing)',
              marginBottom: '12px',
              boxShadow: 'var(--shadow)',
            }}
          >SUBSCRIBE NOW</button>

          <button
            onClick={onClose}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: 'var(--card-radius)',
              background: 'none',
              fontFamily: 'var(--font-body)',
              fontSize: '13px',
              color: 'var(--text-muted)',
            }}
          >Maybe later</button>
        </div>

        <div style={{ height: '24px' }} />
      </div>
    </div>
  );
}
