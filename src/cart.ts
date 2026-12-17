import type { Product } from './data/products.ts';

export interface CartItem {
  product: Product;
  qty: number;
}

export type CartState = Record<string, CartItem>;

export function addToCart(cart: CartState, product: Product): CartState {
  const existing = cart[product.id];
  return {
    ...cart,
    [product.id]: { product, qty: (existing?.qty ?? 0) + 1 },
  };
}

export function setQty(cart: CartState, id: string, qty: number): CartState {
  if (!cart[id]) return cart;
  if (qty <= 0) {
    const next = { ...cart };
    delete next[id];
    return next;
  }
  return { ...cart, [id]: { ...cart[id], qty } };
}

export function cartItems(cart: CartState): CartItem[] {
  return Object.values(cart);
}

export function cartCount(cart: CartState): number {
  return cartItems(cart).reduce((sum, item) => sum + item.qty, 0);
}

export function cartTotal(cart: CartState): number {
  return cartItems(cart).reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0,
  );
}

export function buildWhatsAppMessage(cart: CartState): string {
  const lines = cartItems(cart).map(
    (item) =>
      `${item.qty}x ${item.product.name} (US$ ${item.product.price.toFixed(2)})`,
  );
  const total = cartTotal(cart).toFixed(2);
  return [
    'Olá, Brazil Plus! Quero fazer um pedido pelo site:',
    '',
    ...lines,
    '',
    `Total: US$ ${total}`,
    '',
    'Pode confirmar a disponibilidade e a retirada, por favor?',
  ].join('\n');
}

export function buildWhatsAppUrl(cart: CartState, number: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(buildWhatsAppMessage(cart))}`;
}
