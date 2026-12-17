import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  addToCart,
  setQty,
  cartCount,
  cartTotal,
  buildWhatsAppUrl,
  buildWhatsAppMessage,
} from './cart.ts';
import type { Product } from './data/products.ts';

const acai: Product = {
  id: 'acai',
  name: 'Açaí zero açúcar 500ml',
  price: 12.97,
  category: 'Polpa + Sorvete',
};
const coxinha: Product = {
  id: 'coxinha',
  name: 'Coxinha congelada 1.2kg',
  price: 30.99,
  category: 'Salgadinhos para festa',
};

test('adicionar soma quantidade e total', () => {
  let cart = addToCart({}, acai);
  cart = addToCart(cart, acai);
  cart = addToCart(cart, coxinha);
  assert.equal(cartCount(cart), 3);
  assert.equal(cartTotal(cart).toFixed(2), '56.93');
});

test('setQty zero remove o item', () => {
  let cart = addToCart({}, acai);
  cart = setQty(cart, 'acai', 0);
  assert.equal(cartCount(cart), 0);
});

test('mensagem e URL do WhatsApp levam itens e total codificados', () => {
  const cart = addToCart({}, coxinha);
  const msg = buildWhatsAppMessage(cart);
  assert.match(msg, /1x Coxinha congelada 1\.2kg/);
  assert.match(msg, /Total: US\$ 30\.99/);
  const url = buildWhatsAppUrl(cart, '13465318555');
  assert.ok(url.startsWith('https://wa.me/13465318555?text='));
  assert.equal(decodeURIComponent(url.split('text=')[1]), msg);
});
