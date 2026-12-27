"use client";

import { useSyncExternalStore } from "react";
import { CART_EVENT, getCart, type CartItem } from "@/lib/quote-cart";

const EMPTY: CartItem[] = [];
let lastRaw = "[]";
let lastItems = EMPTY;

function subscribe(onChange: () => void) {
  window.addEventListener(CART_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CART_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// useSyncExternalStore needs the same array back while nothing has changed.
function snapshot(): CartItem[] {
  const items = getCart();
  const raw = JSON.stringify(items);
  if (raw !== lastRaw) {
    lastRaw = raw;
    lastItems = items;
  }
  return lastItems;
}

/** The buyer's saved quote list. Empty on the server, so markup always matches. */
export function useQuoteCart(): CartItem[] {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}
