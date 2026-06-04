import { useState, useRef } from 'react';
import { addItem, mockExtract, CATEGORIES, isAtLimit, FREE_LIMIT } from '../store';

export default function AddItemScreen({ onBack, onAdded, onUpgradeNeeded }) {
  const [mode, setMode] = useState(null); // 'upload' | 'link'
  const [link, setLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [extracted, setExtracted] = useState(null);
  const [category, setCategory] = useState('');
  const [saved, setSaved] = useState(false);
  const fileRef = useRef();

  function startExtract() {
    setLoading(true);
    setExtracted(null);
    setTimeout(() => {
      const data = mockExtract();
      setExtracted(data);
      setCategory(data.category);
      setLoading(false);
    }, 2000);
  }

  function handleLinkSubmit(e) {
    e.preventDefault();
    if (!link.trim()) return;
    setMode('link');
    startExtract();
  }

  function handleFileChange(e) {
    if (e.target.files?.[0]) {
      setMode('upload');
      startExtract();
    }
  }

  function handleSave() {
    if (isAtLimit()) {
      onUpgradeNeeded();
      return;
    }
    addItem({
      ...extracted,
      category,
      link: mode === 'link' ? link : null,
    });
    setSaved(true);
    setTimeout(() => {
      onAdded();
    }, 800);
  }

  if (saved) {
    return (
      <div style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        animation: 'fadeInScale 0.3s ease both',
      }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'var(--gradient)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '22px',
          fontWeight: 'var(--font-weight)',
          letterSpacing: 'var(--letter-spacing)',
          color: 'var(--text)',
        }}>SAVED!</div>
      </div>
    );
  }

  return (
    <div className="screen" style={{ padding: '0' }}>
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
          }}>ADD ITEM</div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Save something you love</div>
        </div>
      </div>

      <div style={{ padding: '0 20px' }}>

        {/* Loading state */}
        {loading && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '48px 0',
            gap: '20px',
            animation: 'fadeIn 0.3s ease both',
          }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              border: '3px solid var(--border)',
              borderTopColor: 'var(--accent)',
              animation: 'spin 0.8s linear infinite',
            }} />
            <div style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--text-muted)',
              fontSize: '14px',
              textAlign: 'center',
            }}>
              <div style={{ fontWeight: '600', color: 'var(--text)', marginBottom: '4px' }}>Analyzing...</div>
              Extracting product details
            </div>
          </div>
        )}

        {/* Extracted result */}
        {!loading && extracted && (
          <div style={{ animation: 'fadeIn 0.4s ease both' }}>
            <div style={{
              borderRadius: 'var(--card-radius)',
              overflow: 'hidden',
              border: '1px solid var(--border)',
              marginBottom: '20px',
            }}>
              <img
                src={extracted.image}
                alt={extracted.name}
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
              <div style={{ padding: '16px', background: 'var(--surface)' }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 'var(--font-weight)',
                  fontSize: '18px',
                  letterSpacing: 'var(--letter-spacing)',
                  color: 'var(--text)',
                  marginBottom: '4px',
                }}>{extracted.name.toUpperCase()}</div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: '700',
                    fontSize: '16px',
                    color: 'var(--accent)',
                  }}>{extracted.price}</span>
                  {extracted.brand && (
                    <span style={{
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--font-body)',
                    }}>{extracted.brand}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Category selector */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '12px',
                fontWeight: '600',
                color: 'var(--text-muted)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '10px',
              }}>CATEGORY</div>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
              }}>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '30px',
                      fontFamily: 'var(--font-body)',
                      fontSize: '13px',
                      fontWeight: '600',
                      background: category === cat ? 'var(--accent)' : 'var(--surface)',
                      color: category === cat ? 'var(--text-invert)' : 'var(--text)',
                      border: `1px solid ${category === cat ? 'var(--accent)' : 'var(--border)'}`,
                      transition: 'all 0.2s ease',
                    }}
                  >{cat}</button>
                ))}
              </div>
            </div>

            <button
              onClick={handleSave}
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: 'var(--card-radius)',
                background: 'var(--gradient)',
                color: 'white',
                fontFamily: 'var(--font-display)',
                fontWeight: 'var(--font-weight)',
                fontSize: '16px',
                letterSpacing: 'var(--letter-spacing)',
                boxShadow: 'var(--shadow)',
              }}
            >SAVE TO WARDROBE</button>
          </div>
        )}

        {/* Initial choice — shown when no mode selected yet */}
        {!loading && !extracted && (
          <div style={{ animation: 'fadeIn 0.4s ease both' }}>
            {/* Upload screenshot */}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            <button
              onClick={() => fileRef.current?.click()}
              style={{
                width: '100%',
                padding: '28px',
                borderRadius: 'var(--card-radius)',
                background: 'var(--surface)',
                border: `2px dashed var(--border)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '16px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--accent)';
                e.currentTarget.style.background = 'var(--surface-alt)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.background = 'var(--surface)';
              }}
            >
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: 'var(--gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 16V8M8 12l4-4 4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="3" y="3" width="18" height="18" rx="3" stroke="white" strokeWidth="2"/>
                </svg>
              </div>
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 'var(--font-weight)',
                  fontSize: '15px',
                  letterSpacing: 'var(--letter-spacing)',
                  color: 'var(--text)',
                  marginBottom: '3px',
                }}>UPLOAD SCREENSHOT</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>
                  From your camera roll
                </div>
              </div>
            </button>

            {/* Divider */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              margin: '20px 0',
            }}>
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>OR</span>
              <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
            </div>

            {/* Paste link */}
            <form onSubmit={handleLinkSubmit}>
              <div style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                background: 'var(--surface)',
                borderRadius: 'var(--card-radius)',
                border: '1px solid var(--border)',
                padding: '4px 4px 4px 16px',
                transition: 'border-color 0.2s ease',
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                  <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <input
                  type="url"
                  placeholder="Paste product link..."
                  value={link}
                  onChange={e => setLink(e.target.value)}
                  style={{
                    flex: 1,
                    background: 'none',
                    border: 'none',
                    fontSize: '14px',
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text)',
                    padding: '10px 0',
                  }}
                />
                <button
                  type="submit"
                  disabled={!link.trim()}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 'calc(var(--card-radius) - 4px)',
                    background: link.trim() ? 'var(--gradient)' : 'var(--surface-alt)',
                    color: link.trim() ? 'white' : 'var(--text-muted)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '13px',
                    fontWeight: '600',
                    transition: 'all 0.2s ease',
                  }}
                >Go</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
