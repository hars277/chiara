"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { seedProducts } from "@/lib/seed";

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  cart: "chiarra_cart",
  wishlist: "chiarra_wishlist",
  user: "chiarra_user",
  admin: "chiarra_admin",
  products: "chiarra_products",
  users: "chiarra_users"
};

const demoUser = {
  name: "Chìarra Muse",
  email: "demo@chiarra.com",
  password: "demo123"
};

function getStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function setStorage(key, value) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function StoreProvider({ children }) {
  const [booted, setBooted] = useState(false);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [customProducts, setCustomProducts] = useState([]);

  useEffect(() => {
    const users = getStorage(STORAGE_KEYS.users, [demoUser]);
    if (!users.find((item) => item.email === demoUser.email)) {
      users.push(demoUser);
      setStorage(STORAGE_KEYS.users, users);
    }
    setCart(getStorage(STORAGE_KEYS.cart, []));
    setWishlist(getStorage(STORAGE_KEYS.wishlist, []));
    setUser(getStorage(STORAGE_KEYS.user, null));
    setIsAdmin(getStorage(STORAGE_KEYS.admin, false));
    setCustomProducts(getStorage(STORAGE_KEYS.products, []));
    setBooted(true);
  }, []);

  useEffect(() => {
    if (!booted) return;
    setStorage(STORAGE_KEYS.cart, cart);
  }, [cart, booted]);

  useEffect(() => {
    if (!booted) return;
    setStorage(STORAGE_KEYS.wishlist, wishlist);
  }, [wishlist, booted]);

  useEffect(() => {
    if (!booted) return;
    setStorage(STORAGE_KEYS.user, user);
  }, [user, booted]);

  useEffect(() => {
    if (!booted) return;
    setStorage(STORAGE_KEYS.admin, isAdmin);
  }, [isAdmin, booted]);

  useEffect(() => {
    if (!booted) return;
    setStorage(STORAGE_KEYS.products, customProducts);
  }, [customProducts, booted]);

  const products = useMemo(() => [...customProducts, ...seedProducts], [customProducts]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(product, quantity = 1) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...current, { id: product.id, slug: product.slug, name: product.name, image: product.image, price: product.price, quantity }];
    });
  }

  function updateQuantity(id, quantity) {
    if (quantity <= 0) {
      setCart((current) => current.filter((item) => item.id !== id));
      return;
    }
    setCart((current) => current.map((item) => (item.id === id ? { ...item, quantity } : item)));
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function toggleWishlist(productId) {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  }

  function login(email, password) {
    const users = getStorage(STORAGE_KEYS.users, [demoUser]);
    const match = users.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
    if (!match) return { ok: false, message: "Invalid email or password." };
    setUser({ name: match.name, email: match.email });
    return { ok: true };
  }

  function register(name, email, password) {
    const users = getStorage(STORAGE_KEYS.users, [demoUser]);
    if (users.find((item) => item.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: "An account with this email already exists." };
    }
    const nextUsers = [...users, { name, email, password }];
    setStorage(STORAGE_KEYS.users, nextUsers);
    setUser({ name, email });
    return { ok: true };
  }

  function logout() {
    setUser(null);
  }

  function adminLogin(email, password) {
    if (email === "admin@chiarra.com" && password === "chiarra123") {
      setIsAdmin(true);
      return { ok: true };
    }
    return { ok: false, message: "Invalid admin credentials." };
  }

  function adminLogout() {
    setIsAdmin(false);
  }

  function addProduct(input) {
    const product = {
      id: `custom-${Date.now()}`,
      slug: slugify(input.name),
      name: input.name,
      price: Number(input.price),
      compareAt: Number(input.compareAt || 0),
      badge: input.badge || "New",
      category: input.category,
      collection: input.collection,
      section: input.section,
      image: input.image,
      description: input.description,
      details: [input.material, input.shipping, input.fit].filter(Boolean)
    };
    setCustomProducts((current) => [product, ...current]);
    return product;
  }

  function deleteProduct(id) {
    setCustomProducts((current) => current.filter((item) => item.id !== id));
    setCart((current) => current.filter((item) => item.id !== id));
    setWishlist((current) => current.filter((item) => item !== id));
  }

  const value = {
    booted,
    products,
    cart,
    cartCount,
    wishlist,
    user,
    isAdmin,
    addToCart,
    updateQuantity,
    removeFromCart,
    toggleWishlist,
    login,
    register,
    logout,
    adminLogin,
    adminLogout,
    addProduct,
    deleteProduct
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return context;
}
