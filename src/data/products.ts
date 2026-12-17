import { productImages } from './productImages';
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  note?: string;
  tag?: string;
  image?: string;
}

export const CATEGORIES = [
  'Todos',
  'Farinhas',
  'Frios',
  'Salgadinhos para festa',
  'Polpa + Sorvete',
  'Grãos',
  'Mercearia',
] as const;

const p = (
  name: string,
  price: number,
  category: string,
  note?: string,
  tag?: string,
): Product => ({
  id: name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, ''),
  name,
  price,
  category,
  note,
  tag,
});

export const PRODUCTS: Product[] = [
  // Farinhas
  p('Kimilho Flocão (cuscuz)', 4.49, 'Farinhas'),
  p('Farofa tradicional', 5.99, 'Farinhas'),
  p('Tapioca Amafil', 4.99, 'Farinhas'),
  // Frios
  p('Linguiça Toscana (Copacabana)', 10.99, 'Frios', undefined, 'Churrasco'),
  p('Calabresa (Copacabana)', 10.99, 'Frios', undefined, 'Churrasco'),
  p('Pão francês (congelado) 10 un', 10.99, 'Frios', '10 unidades'),
  // Salgadinhos para festa
  p('Coxinha congelada 1.2kg', 30.99, 'Salgadinhos para festa', 'Média de 50+ unidades', 'Festa'),
  p('Coxinha de frango c/ catupiry 1.2kg', 31.99, 'Salgadinhos para festa', 'Média de 50+ unidades', 'Festa'),
  p('Kit festa combo 1', 29.99, 'Salgadinhos para festa', 'Pedir com pelo menos 2 dias de antecedência', 'Kit'),
  p('Cento de coxinhas (quentinhas)', 75.0, 'Salgadinhos para festa', 'Prontinhas para servir', 'Festa'),
  p('Kit festa combo 3', 95.99, 'Salgadinhos para festa', 'Pedir com pelo menos 2 dias de antecedência', 'Kit'),
  // Polpa + Sorvete
  p('Polpa de cajá', 8.99, 'Polpa + Sorvete'),
  p('Polpa de graviola', 8.99, 'Polpa + Sorvete', 'Caixa com 4 unidades'),
  p('Polpa de maracujá', 9.99, 'Polpa + Sorvete'),
  p('Açaí zero açúcar 500ml', 12.97, 'Polpa + Sorvete', 'Vegano, gluten free e lactose free', 'Açaí'),
  p('Sorbet de limão 500ml', 12.97, 'Polpa + Sorvete', 'Vegano, gluten free e lactose free'),
  // Grãos
  p('Feijão Carioca Camil', 7.99, 'Grãos'),
  p('Arroz Prato Fino 10lb', 20.99, 'Grãos'),
  p('Arroz Camil 4lb', 8.99, 'Grãos'),
  p('Arroz Tio João 1kg', 7.99, 'Grãos'),
  // Mercearia
  p('Chipa 1kg', 22.99, 'Mercearia'),
  p('Zero Cal 100ml', 5.99, 'Mercearia'),
  p('Biscoito Água e Sal Renata', 3.99, 'Mercearia'),
  p('Fandangos presunto 160g', 11.99, 'Mercearia', undefined, 'Saudade'),
  p('Suco de uva Ades 1L', 5.99, 'Mercearia'),
  p('Pimenta dedo de moça 300g', 12.99, 'Mercearia'),
  p('Erva Mate Chimarrão', 15.99, 'Mercearia'),
  p('Batata Palha Yoki', 4.59, 'Mercearia'),
  p('Macaxeira / Mandioca frita', 5.99, 'Mercearia'),
  p('Sonho de Valsa (unidade)', 0.99, 'Mercearia', undefined, 'Saudade'),
  p('Flocão de milho', 3.99, 'Mercearia'),
  p('Guaraná Antarctica Diet', 13.99, 'Mercearia', undefined, 'Saudade'),
  p('Guaraná', 12.99, 'Mercearia', undefined, 'Saudade'),
  p('Requeijão Catupiry 200g', 7.99, 'Mercearia'),
  p('Goiabada', 3.2, 'Mercearia'),
  p('Goiabada cascão', 6.99, 'Mercearia'),
  p('Goiabada 1kg', 7.67, 'Mercearia'),
  p('Sal grosso temperado', 4.99, 'Mercearia', undefined, 'Churrasco'),
  p('Sal grosso para churrasco', 3.59, 'Mercearia', undefined, 'Churrasco'),
  p('Toddynho', 3.99, 'Mercearia', undefined, 'Saudade'),
  p('Farofa Bom Gosto costelinha defumada', 6.99, 'Mercearia'),
  p('Bacalhau dessalgado congelado 600g', 49.99, 'Mercearia', undefined, 'Premium'),
  p('Geleia de mocotó morango', 5.49, 'Mercearia'),
  p('Bis branco', 4.15, 'Mercearia', undefined, 'Saudade'),
  p('Biscoito Água e Sal Marilan', 3.99, 'Mercearia'),
  p('Pão de queijo 1kg', 16.99, 'Mercearia', undefined, 'Queridinho'),
  p('Fubá mimoso 1kg', 5.99, 'Mercearia'),
  p('Pão de alho', 6.99, 'Mercearia', undefined, 'Churrasco'),
  p('Pequi fatiado', 14.99, 'Mercearia'),
  p('Leite condensado Itambé', 3.99, 'Mercearia'),
  p('Palmito de Pupunha', 9.99, 'Mercearia'),
  p('Skala Mais Cachos', 9.99, 'Mercearia'),
  p('Forminha várias cores', 1.99, 'Mercearia', undefined, 'Festa'),
  p('Diamante Negro 300g (Ovo de Páscoa)', 39.99, 'Mercearia', undefined, 'Premium'),
];

const NO_PHOTO = new Set(['leite-condensado-itambe']);
for (const product of PRODUCTS) {
  if (!NO_PHOTO.has(product.id)) product.image = productImages[product.id];
}

export const WHATSAPP_NUMBER = '13465318555';

export const formatPrice = (value: number): string =>
  `US$ ${value.toFixed(2).replace('.', ',')}`;
