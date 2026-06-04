const STORAGE_KEYS = {
  ONBOARDING: 'savedit_onboarding',
  ITEMS: 'savedit_items',
  WISHLIST: 'savedit_wishlist',
  PRO: 'savedit_pro',
};

const FREE_LIMIT = 30;

export function getOnboarding() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ONBOARDING));
  } catch { return null; }
}

export function saveOnboarding(data) {
  localStorage.setItem(STORAGE_KEYS.ONBOARDING, JSON.stringify(data));
}

export function getItems() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ITEMS)) || [];
  } catch { return []; }
}

export function saveItems(items) {
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
}

export function addItem(item) {
  const items = getItems();
  const newItem = { ...item, id: Date.now().toString(), createdAt: new Date().toISOString() };
  items.push(newItem);
  saveItems(items);
  return newItem;
}

export function deleteItem(id) {
  const items = getItems().filter(i => i.id !== id);
  saveItems(items);
  // also remove from wishlist
  const wishlist = getWishlist().filter(i => i !== id);
  saveWishlist(wishlist);
}

export function updateItem(id, updates) {
  const items = getItems().map(i => i.id === id ? { ...i, ...updates } : i);
  saveItems(items);
}

export function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST)) || [];
  } catch { return []; }
}

export function saveWishlist(ids) {
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(ids));
}

export function toggleWishlist(id) {
  const wishlist = getWishlist();
  const idx = wishlist.indexOf(id);
  if (idx === -1) wishlist.push(id);
  else wishlist.splice(idx, 1);
  saveWishlist(wishlist);
  return wishlist.indexOf(id) !== -1;
}

export function isPro() {
  return localStorage.getItem(STORAGE_KEYS.PRO) === 'true';
}

export function setPro(val) {
  localStorage.setItem(STORAGE_KEYS.PRO, String(val));
}

export function isAtLimit() {
  return !isPro() && getItems().length >= FREE_LIMIT;
}

export { FREE_LIMIT };

export const CATEGORIES = ['Tops', 'Bottoms', 'Shoes', 'Dresses', 'Accessories', 'Outfits'];

export const CATEGORY_IMAGES = {
  Tops: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',
  Bottoms: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80',
  Shoes: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
  Dresses: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80',
  Accessories: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&q=80',
  Outfits: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80',
};

// Mock AI extraction
const MOCK_PRODUCTS = [
  { name: 'Oversized Graphic Tee', price: '$34', brand: 'Urban Outfitters', category: 'Tops', image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&q=80' },
  { name: 'Vintage Wash Denim Jacket', price: '$89', brand: 'Levi\'s', category: 'Tops', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80' },
  { name: 'High-Rise Cargo Pants', price: '$65', brand: 'ZARA', category: 'Bottoms', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&q=80' },
  { name: 'Wide-Leg Linen Trousers', price: '$78', brand: 'COS', category: 'Bottoms', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4e0a?w=400&q=80' },
  { name: 'Air Jordan 1 Retro High', price: '$180', brand: 'Nike', category: 'Shoes', image: 'https://images.unsplash.com/photo-1556906781-9a412961a28b?w=400&q=80' },
  { name: 'Platform Chelsea Boots', price: '$145', brand: 'Dr. Martens', category: 'Shoes', image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=400&q=80' },
  { name: 'Slip Midi Dress', price: '$55', brand: 'ASOS', category: 'Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80' },
  { name: 'Floral Wrap Mini Dress', price: '$49', brand: 'H&M', category: 'Dresses', image: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=400&q=80' },
  { name: 'Gold Chain Necklace', price: '$28', brand: 'SHEIN', category: 'Accessories', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80' },
  { name: 'Mini Crossbody Bag', price: '$95', brand: 'Coach', category: 'Accessories', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80' },
  { name: 'Monochrome Street Look', price: '$210', brand: 'Curated', category: 'Outfits', image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80' },
];

export function mockExtract() {
  return MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)];
}
