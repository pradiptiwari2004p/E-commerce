import { MOCK_PRODUCTS, CATEGORIES_DATA } from '../utils/mockData';

const BASE_URL = 'https://fakestoreapi.com';

/**
 * Helper to fetch with timeout to prevent hanging UI
 */
const fetchWithTimeout = async (url, options = {}, timeout = 6000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
};

/**
 * Fetch all products or filter by criteria
 */
export const getProducts = async ({
  category = null,
  search = '',
  sort = 'featured',
  minPrice = 0,
  maxPrice = Infinity,
  minRating = 0,
} = {}) => {
  let products = [];

  try {
    const url = category && category !== 'all'
      ? `${BASE_URL}/products/category/${encodeURIComponent(category)}`
      : `${BASE_URL}/products`;

    const response = await fetchWithTimeout(url);

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }

    const data = await response.json();
    products = data.map((item) => ({
      ...item,
      discountPercentage: item.id % 2 === 0 ? 15 : 10,
    }));
  } catch (error) {
    console.warn('API fetch failed or timed out. Using resilient fallback dataset:', error.message);
    // Use fallback mock products
    products = [...MOCK_PRODUCTS];

    if (category && category !== 'all') {
      products = products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }
  }

  // Apply Search filter (title, category, description)
  if (search && search.trim()) {
    const query = search.trim().toLowerCase();
    products = products.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.description && p.description.toLowerCase().includes(query))
    );
  }

  // Apply Price filters
  if (minPrice > 0 || maxPrice < Infinity) {
    products = products.filter(
      (p) => p.price >= minPrice && (maxPrice === Infinity || p.price <= maxPrice)
    );
  }

  // Apply Rating filter
  if (minRating > 0) {
    products = products.filter((p) => p.rating && p.rating.rate >= minRating);
  }

  // Apply Sorting
  switch (sort) {
    case 'price-asc':
      products.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      products.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      products.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
      break;
    case 'name-asc':
      products.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'name-desc':
      products.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case 'featured':
    default:
      products.sort((a, b) => (b.rating?.count || 0) - (a.rating?.count || 0));
      break;
  }

  return products;
};

/**
 * Fetch a single product by ID
 */
export const getProductById = async (id) => {
  const numericId = Number(id);

  try {
    const response = await fetchWithTimeout(`${BASE_URL}/products/${numericId}`);
    if (!response.ok) {
      throw new Error(`Product not found (status ${response.status})`);
    }
    const data = await response.json();
    return {
      ...data,
      discountPercentage: data.id % 2 === 0 ? 15 : 10,
    };
  } catch (error) {
    console.warn(`API fetch for product #${id} failed. Falling back to local data:`, error.message);
    const mock = MOCK_PRODUCTS.find((p) => p.id === numericId);
    if (mock) return mock;
    throw new Error('Product not found.');
  }
};

/**
 * Fetch all available categories
 */
export const getCategories = async () => {
  try {
    const response = await fetchWithTimeout(`${BASE_URL}/products/categories`);
    if (!response.ok) throw new Error('Failed to load categories');
    const apiCategories = await response.json();
    return apiCategories;
  } catch (error) {
    console.warn('API category fetch failed. Using fallback categories:', error.message);
    return ["electronics", "jewelry", "men's clothing", "women's clothing"];
  }
};

/**
 * Fetch related products
 */
export const getRelatedProducts = async (category, currentProductId) => {
  try {
    const all = await getProducts({ category });
    return all.filter((p) => Number(p.id) !== Number(currentProductId)).slice(0, 4);
  } catch (error) {
    return MOCK_PRODUCTS.filter(
      (p) => p.category.toLowerCase() === category?.toLowerCase() && p.id !== Number(currentProductId)
    ).slice(0, 4);
  }
};
