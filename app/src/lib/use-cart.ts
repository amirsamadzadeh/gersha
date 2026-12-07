"use client";

import { useSyncExternalStore } from "react";
import { cartStore } from "./cart-store";

const noopSubscribe = () => () => {};

export function useCart() {
  const items = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );

  // false on the server and during hydration, so the first paint matches the server html
  const ready = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return { items, count, subtotal, ready };
}
