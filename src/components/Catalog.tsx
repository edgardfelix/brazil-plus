import { useMemo, useState } from 'react';
import styled from 'styled-components';
import { CATEGORIES, PRODUCTS, formatPrice, type Product } from '../data/products';
import { Reveal } from './Reveal';

const Section = styled.section`
  max-width: 1180px;
  margin: 0 auto;
  padding: 70px 20px 30px;
`;

const Heading = styled.div`
  text-align: center;
  margin-bottom: 34px;
  h2 {
    font-family: ${({ theme }) => theme.font.display};
    font-size: clamp(32px, 5.4vw, 48px);
    color: ${({ theme }) => theme.colors.greenDark};
    letter-spacing: -0.5px;
  }
  p {
    margin-top: 10px;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 17px;
  }
`;

const Toolbar = styled.div`
  position: sticky;
  top: 68px;
  z-index: 20;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: rgba(255, 249, 239, 0.97);
  border: 1px solid ${({ theme }) => theme.colors.line};
  box-shadow: ${({ theme }) => theme.shadow.card};
  margin-bottom: 30px;
`;

const Search = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  background: ${({ theme }) => theme.colors.paper};
  border: 2px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 12px 16px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  &:focus-within {
    border-color: ${({ theme }) => theme.colors.green};
    box-shadow: ${({ theme }) => theme.shadow.glowGreen};
  }
  svg { color: ${({ theme }) => theme.colors.green}; flex: none; }
  input {
    border: none;
    outline: none;
    font-size: 16px;
    width: 100%;
    background: transparent;
    color: ${({ theme }) => theme.colors.ink};
  }
`;

const Filters = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 14px;
`;

const FilterButton = styled.button<{ $active: boolean }>`
  border: 2px solid
    ${({ theme, $active }) => ($active ? theme.colors.green : theme.colors.line)};
  background: ${({ theme, $active }) => ($active ? theme.colors.green : theme.colors.paper)};
  color: ${({ $active }) => ($active ? '#fff' : 'inherit')};
  font-weight: 700;
  font-size: 14.5px;
  padding: 9px 16px;
  border-radius: ${({ theme }) => theme.radius.sm};
  transition: all 0.2s ease;
  &:hover { transform: translateY(-2px); }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
  @media (max-width: 560px) {
    grid-template-columns: repeat(auto-fill, minmax(158px, 1fr));
    gap: 14px;
  }
`;

const CATEGORY_STYLE: Record<string, { bg: string; accent: string; letter: string }> = {
  Farinhas: { bg: '#FFF3D6', accent: '#B97E04', letter: 'F' },
  Frios: { bg: '#E3F2E8', accent: '#0B6E3C', letter: 'Fr' },
  'Salgadinhos para festa': { bg: '#FDEBD2', accent: '#C25E10', letter: 'S' },
  'Polpa + Sorvete': { bg: '#EFE7F5', accent: '#3B1F4E', letter: 'A' },
  Grãos: { bg: '#F3EAD8', accent: '#7A5A21', letter: 'G' },
  Mercearia: { bg: '#E8F0E4', accent: '#07482A', letter: 'M' },
};

const Card = styled.article`
  content-visibility: auto;
  contain-intrinsic-size: auto 340px;
  background: ${({ theme }) => theme.colors.paper};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: ${({ theme }) => theme.shadow.card};
  transition: transform 0.25s ease;
  &:hover {
    transform: translateY(-6px);
    box-shadow: ${({ theme }) => theme.shadow.lift};
  }
`;

const CardPhoto = styled.div`
  aspect-ratio: 1 / 1;
  background: #fff;
  position: relative;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const CardArt = styled.div<{ $bg: string; $accent: string }>`
  aspect-ratio: 1 / 1;
  background:
    radial-gradient(120px 70px at 85% 15%, ${({ $accent }) => $accent}33, transparent 70%),
    radial-gradient(90px 60px at 8% 90%, ${({ $accent }) => $accent}26, transparent 70%),
    ${({ $bg }) => $bg};
  display: grid;
  place-items: center;
  position: relative;
  overflow: hidden;
  span {
    font-family: ${({ theme }) => theme.font.display};
    font-weight: 800;
    font-size: 52px;
    color: ${({ $accent }) => $accent};
    opacity: 0.9;
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }
  ${Card}:hover & span { transform: scale(1.18) rotate(-4deg); }
`;

const Tag = styled.span`
  position: absolute;
  top: 10px;
  left: 10px;
  background: ${({ theme }) => theme.colors.yellow};
  color: ${({ theme }) => theme.colors.ink};
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  padding: 4px 9px;
  border-radius: ${({ theme }) => theme.radius.sm};
`;

const CardBody = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  h3 {
    font-size: 16.5px;
    line-height: 1.3;
    font-family: ${({ theme }) => theme.font.display};
  }
  small { color: ${({ theme }) => theme.colors.muted}; font-size: 13.5px; line-height: 1.4; }
`;

const CardFoot = styled.div`
  margin-top: auto;
  padding-top: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const Price = styled.strong`
  font-size: 19px;
  color: ${({ theme }) => theme.colors.greenDark};
  font-family: ${({ theme }) => theme.font.display};
`;

const AddButton = styled.button<{ $added: boolean }>`
  border: none;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme, $added }) => ($added ? theme.colors.yellow : theme.colors.green)};
  color: ${({ theme, $added }) => ($added ? theme.colors.ink : '#fff')};
  font-weight: 800;
  font-size: 14.5px;
  padding: 10px 15px;
  transition: all 0.2s ease;
  &:hover { transform: translateY(-2px); }
  &:active { transform: scale(0.94); }
`;

const Empty = styled.p`
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 17px;
  padding: 44px 0;
`;

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function Catalog({ onAdd }: { onAdd: (product: Product) => void }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('Todos');
  const [addedId, setAddedId] = useState<string | null>(null);

  const visible = useMemo(() => {
    const q = normalize(query.trim());
    return PRODUCTS.filter((product) => {
      const inCategory = category === 'Todos' || product.category === category;
      const inQuery =
        !q ||
        normalize(product.name).includes(q) ||
        normalize(product.category).includes(q);
      return inCategory && inQuery;
    });
  }, [query, category]);

  const handleAdd = (product: Product) => {
    onAdd(product);
    setAddedId(product.id);
    window.setTimeout(() => setAddedId((current) => (current === product.id ? null : current)), 1100);
  };

  return (
    <Section id="catalogo">
      <Reveal>
        <Heading>
          <h2>Catálogo da loja</h2>
          <p>Preços reais da Brazil Plus. Toque em adicionar e monte seu pedido.</p>
        </Heading>
      </Reveal>
      <Toolbar>
        <Search>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.8-3.8" />
          </svg>
          <input
            type="search"
            placeholder="Buscar coxinha, açaí, guaraná..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Buscar produto"
          />
        </Search>
        <Filters role="group" aria-label="Filtrar por categoria">
          {CATEGORIES.map((item) => (
            <FilterButton
              key={item}
              $active={category === item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              {item}
            </FilterButton>
          ))}
        </Filters>
      </Toolbar>
      {visible.length === 0 ? (
        <Empty>Nenhum produto encontrado com esse nome. Tente outra busca.</Empty>
      ) : (
        <Grid>
          {visible.map((product, index) => {
            const style = CATEGORY_STYLE[product.category];
            const added = addedId === product.id;
            return (
              <Reveal key={product.id} delay={Math.min(index % 8, 4) * 60}>
                <Card>
                  {product.image ? (
                    <CardPhoto>
                      {product.tag && <Tag>{product.tag}</Tag>}
                      <img src={product.image} alt={product.name} width={480} height={480} loading="lazy" decoding="async" />
                    </CardPhoto>
                  ) : (
                    <CardArt $bg={style.bg} $accent={style.accent} aria-hidden="true">
                      {product.tag && <Tag>{product.tag}</Tag>}
                      <span>{style.letter}</span>
                    </CardArt>
                  )}
                  <CardBody>
                    <h3>{product.name}</h3>
                    <small>{product.note ?? product.category}</small>
                    <CardFoot>
                      <Price>{formatPrice(product.price)}</Price>
                      <AddButton $added={added} onClick={() => handleAdd(product)}>
                        {added ? 'Adicionado' : 'Adicionar'}
                      </AddButton>
                    </CardFoot>
                  </CardBody>
                </Card>
              </Reveal>
            );
          })}
        </Grid>
      )}
    </Section>
  );
}
