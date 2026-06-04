export default function BottomNav({ active, onNavigate }) {
  const tabs = [
    { id: 'home', icon: HomeIcon, label: 'Home' },
    { id: 'search', icon: SearchIcon, label: 'Search' },
    { id: 'add', icon: null, label: 'Add' },
    { id: 'wishlist', icon: HeartIcon, label: 'Wishlist' },
    { id: 'profile', icon: ProfileIcon, label: 'Profile' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: '50%',
      transform: 'translateX(-50%)',
      width: '100%',
      maxWidth: '390px',
      background: 'var(--nav-bg)',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      padding: '8px 8px 20px',
      zIndex: 100,
    }}>
      {tabs.map(tab => {
        if (tab.id === 'add') {
          return (
            <button
              key="add"
              onClick={() => onNavigate('add')}
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                background: 'var(--gradient)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow), 0 4px 20px rgba(0,0,0,0.3)',
                marginTop: '-8px',
                flexShrink: 0,
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </button>
          );
        }
        const Icon = tab.icon;
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            style={{
              background: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '3px',
              padding: '4px 8px',
              opacity: isActive ? 1 : 0.45,
              transform: isActive ? 'scale(1.05)' : 'scale(1)',
              transition: 'all 0.2s ease',
              minWidth: '52px',
            }}
          >
            <Icon active={isActive} />
            <span style={{
              fontSize: '10px',
              fontFamily: 'var(--font-body)',
              fontWeight: isActive ? '700' : '500',
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
              letterSpacing: '0.03em',
            }}>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function HomeIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M3 9.5L12 3l9 6.5V21H15v-5h-6v5H3V9.5z"
        stroke="var(--text)" strokeWidth="2" strokeLinejoin="round"
        fill={active ? 'var(--accent)' : 'none'}
        style={{ stroke: active ? 'var(--accent)' : 'var(--text)' }}
      />
    </svg>
  );
}

function SearchIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7"
        stroke={active ? 'var(--accent)' : 'var(--text)'}
        strokeWidth="2"
        fill={active ? 'var(--accent)' : 'none'}
        fillOpacity={active ? 0.15 : 0}
      />
      <path d="M20 20l-3-3" stroke={active ? 'var(--accent)' : 'var(--text)'} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function HeartIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M12 21C12 21 3 14.5 3 8.5C3 6 5 4 7.5 4C9.24 4 10.91 5.1 12 6.5C13.09 5.1 14.76 4 16.5 4C19 4 21 6 21 8.5C21 14.5 12 21 12 21Z"
        fill={active ? 'var(--accent)' : 'none'}
        stroke={active ? 'var(--accent)' : 'var(--text)'}
        strokeWidth="2" strokeLinejoin="round"
      />
    </svg>
  );
}

function ProfileIcon({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4"
        fill={active ? 'var(--accent)' : 'none'}
        stroke={active ? 'var(--accent)' : 'var(--text)'}
        strokeWidth="2"
      />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
        stroke={active ? 'var(--accent)' : 'var(--text)'}
        strokeWidth="2" strokeLinecap="round"
      />
    </svg>
  );
}
