import styled from 'styled-components';
import { popIn } from '../styles/GlobalStyle';

const Bar = styled.header`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 40;
  backdrop-filter: blur(14px) saturate(1.4);
  -webkit-backdrop-filter: blur(14px) saturate(1.4);
  background: rgba(255, 249, 239, 0.78);
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
`;

const Inner = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Mark = styled.span`
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.green};
  color: #fff;
  display: grid;
  place-items: center;
  font-family: ${({ theme }) => theme.font.display};
  font-weight: 800;
  font-size: 24px;
  box-shadow: ${({ theme }) => theme.shadow.glowGreen};
  position: relative;
  &::after {
    content: '+';
    position: absolute;
    right: -7px;
    top: -9px;
    color: ${({ theme }) => theme.colors.yellow};
    font-size: 22px;
    text-shadow: 0 1px 6px rgba(245, 179, 1, 0.8);
  }
`;

const BrandText = styled.span`
  line-height: 1.05;
  strong {
    display: block;
    font-family: ${({ theme }) => theme.font.display};
    font-size: 19px;
    letter-spacing: 0.4px;
    color: ${({ theme }) => theme.colors.greenDark};
    em {
      font-style: normal;
      color: ${({ theme }) => theme.colors.yellow};
    }
  }
  small {
    font-size: 12px;
    letter-spacing: 2.2px;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.muted};
  }
`;

const Nav = styled.nav`
  display: none;
  gap: 26px;
  font-weight: 600;
  font-size: 15px;
  a {
    position: relative;
    padding: 4px 0;
    &::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      height: 3px;
      width: 0;
      border-radius: 2px;
      background: ${({ theme }) => theme.colors.yellow};
      transition: width 0.3s ease;
    }
    &:hover::after { width: 100%; }
  }
  @media (min-width: 760px) { display: flex; }
`;

const CartButton = styled.button`
  border: none;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.green};
  color: #fff;
  font-weight: 700;
  font-size: 15px;
  padding: 11px 18px;
  display: flex;
  align-items: center;
  gap: 9px;
  box-shadow: ${({ theme }) => theme.shadow.glowGreen};
  transition: transform 0.2s ease, background 0.2s ease;
  &:hover { transform: translateY(-2px); background: ${({ theme }) => theme.colors.greenDark}; }
  &:active { transform: scale(0.97); }
`;

const Badge = styled.span<{ $count: number }>`
  min-width: 24px;
  height: 24px;
  padding: 0 6px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.yellow};
  color: ${({ theme }) => theme.colors.ink};
  display: grid;
  place-items: center;
  font-size: 13px;
  font-weight: 800;
  animation: ${popIn} 0.35s ease;
`;

export function Header({
  count,
  onOpenCart,
}: {
  count: number;
  onOpenCart: () => void;
}) {
  return (
    <Bar>
      <Inner>
        <Brand href="#inicio" aria-label="Brazil Plus, início">
          <Mark aria-hidden="true">B</Mark>
          <BrandText>
            <strong>
              BRAZIL<em>+</em>
            </strong>
            <small>açaí • market</small>
          </BrandText>
        </Brand>
        <Nav aria-label="Navegação principal">
          <a href="#catalogo">Catálogo</a>
          <a href="#como-pedir">Como pedir</a>
          <a href="#visita">Visita</a>
        </Nav>
        <CartButton onClick={onOpenCart} aria-label={`Abrir carrinho, ${count} itens`}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="9" cy="20" r="1.6" />
            <circle cx="17" cy="20" r="1.6" />
            <path d="M3 3h2l2.4 12.2a1.6 1.6 0 0 0 1.6 1.3h7.9a1.6 1.6 0 0 0 1.6-1.3L20 7H6" />
          </svg>
          Carrinho
          {count > 0 && <Badge key={count} $count={count}>{count}</Badge>}
        </CartButton>
      </Inner>
    </Bar>
  );
}
