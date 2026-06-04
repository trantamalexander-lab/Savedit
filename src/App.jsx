import { useState, useEffect, useCallback } from 'react';
import { getOnboarding, saveOnboarding } from './store';
import { getTheme, applyTheme } from './themes';
import Onboarding from './screens/Onboarding';
import HomeScreen from './screens/HomeScreen';
import AddItemScreen from './screens/AddItemScreen';
import CategoryScreen from './screens/CategoryScreen';
import ItemDetailScreen from './screens/ItemDetailScreen';
import WishlistScreen from './screens/WishlistScreen';
import SearchScreen from './screens/SearchScreen';
import ProfileScreen from './screens/ProfileScreen';
import BottomNav from './components/BottomNav';
import PaywallModal from './components/PaywallModal';

export default function App() {
  const [onboarding, setOnboarding] = useState(() => getOnboarding());
  const [theme, setTheme] = useState(() => getTheme(getOnboarding()));
  const [tab, setTab] = useState('home');
  const [categoryView, setCategoryView] = useState(null);
  const [itemView, setItemView] = useState(null);
  const [addVisible, setAddVisible] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const handleOnboardingComplete = useCallback((answers) => {
    setOnboarding(answers);
    const t = getTheme(answers);
    setTheme(t);
    applyTheme(t);
  }, []);

  const handleRetakeOnboarding = useCallback(() => {
    saveOnboarding(null);
    setOnboarding(null);
  }, []);

  const handleRefresh = useCallback(() => {
    setRefresh(r => r + 1);
  }, []);

  if (!onboarding) {
    return (
      <div className="app-shell" style={{ background: '#0f0f0f' }}>
        <Onboarding onComplete={handleOnboardingComplete} />
      </div>
    );
  }

  function handleNavigate(t) {
    if (t === 'add') {
      setCategoryView(null);
      setItemView(null);
      setAddVisible(true);
    } else {
      setAddVisible(false);
      setCategoryView(null);
      setItemView(null);
      setTab(t);
    }
  }

  function handleCategoryTap(cat) {
    setCategoryView(cat);
    setItemView(null);
    setAddVisible(false);
  }

  function handleItemTap(item) {
    setItemView(item);
    setAddVisible(false);
  }

  function handleBackFromItem() {
    setItemView(null);
    handleRefresh();
  }

  function handleItemDeleted() {
    setItemView(null);
    setCategoryView(null);
    handleRefresh();
  }

  function handleAdded() {
    setAddVisible(false);
    setTab('home');
    handleRefresh();
  }

  const activeTab = addVisible ? 'add' : (itemView ? null : (categoryView ? null : tab));

  return (
    <div className="app-shell">
      {addVisible ? (
        <AddItemScreen
          key={`add-${refresh}`}
          onBack={() => setAddVisible(false)}
          onAdded={handleAdded}
          onUpgradeNeeded={() => setShowPaywall(true)}
        />
      ) : itemView ? (
        <ItemDetailScreen
          key={itemView.id}
          item={itemView}
          onBack={handleBackFromItem}
          onDelete={handleItemDeleted}
        />
      ) : categoryView ? (
        <CategoryScreen
          key={`${categoryView}-${refresh}`}
          category={categoryView}
          onBack={() => setCategoryView(null)}
          onItemTap={handleItemTap}
          refreshKey={refresh}
        />
      ) : tab === 'home' ? (
        <HomeScreen
          key={`home-${refresh}`}
          onCategoryTap={handleCategoryTap}
          theme={theme}
        />
      ) : tab === 'search' ? (
        <SearchScreen
          key={`search-${refresh}`}
          onItemTap={handleItemTap}
        />
      ) : tab === 'wishlist' ? (
        <WishlistScreen
          key={`wishlist-${refresh}`}
          onItemTap={handleItemTap}
        />
      ) : tab === 'profile' ? (
        <ProfileScreen
          key={`profile-${refresh}`}
          onboarding={onboarding}
          theme={theme}
          onRetakeOnboarding={handleRetakeOnboarding}
          onUpgrade={() => setShowPaywall(true)}
        />
      ) : null}

      {!itemView && (
        <BottomNav active={activeTab} onNavigate={handleNavigate} />
      )}

      {showPaywall && (
        <PaywallModal
          onClose={() => setShowPaywall(false)}
          onUpgrade={handleRefresh}
        />
      )}
    </div>
  );
}
