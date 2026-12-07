export type CartItem = {
  key: string; // productId-colorId-size
  productId: string;
  slug: string;
  name: string;
  img: string;
  price: number; // toman, display only
  cup: string;
  type: string;
  colorId: string;
  colorName: string;
  size: string;
  qty: number;
  maxQty: number;
};

export type CartProduct = Pick<
  CartItem,
  "productId" | "slug" | "name" | "img" | "price" | "cup" | "type"
>;

const STORAGE_KEY = "gersha-cart";
const EMPTY: CartItem[] = [];

let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

const read = (raw: string | null): CartItem[] => {
  if (!raw) return EMPTY;
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length
      ? (parsed as CartItem[])
      : EMPTY;
  } catch {
    return EMPTY;
  }
};

const load = () => {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    items = read(localStorage.getItem(STORAGE_KEY));
  } catch {
    items = EMPTY;
  }
};

const commit = (next: CartItem[]) => {
  items = next.length ? next : EMPTY;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
  listeners.forEach((listener) => listener());
};

// small external store, replace with the real cart api later
export const cartStore = {
  subscribe: (listener: () => void) => {
    listeners.add(listener);

    // keep other tabs in sync
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      items = read(e.newValue);
      listener();
    };
    window.addEventListener("storage", onStorage);

    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },

  getSnapshot: () => {
    load();
    return items;
  },

  getServerSnapshot: () => EMPTY,

  // qty 0 removes the item
  setQty: (item: Omit<CartItem, "qty">, qty: number) => {
    load();
    const next = Math.max(0, Math.min(qty, item.maxQty));

    if (next === 0) {
      commit(items.filter((i) => i.key !== item.key));
      return;
    }

    const exists = items.some((i) => i.key === item.key);
    commit(
      exists
        ? items.map((i) => (i.key === item.key ? { ...i, qty: next } : i))
        : [...items, { ...item, qty: next }],
    );
  },

  clear: () => commit(EMPTY),
};
