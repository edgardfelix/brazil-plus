import styled from 'styled-components';
import { cartItems, cartTotal, buildWhatsAppUrl, type CartState } from '../cart';
import { WHATSAPP_NUMBER, formatPrice } from '../data/products';

const Overlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(43, 29, 18, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
  transition: opacity 0.3s ease;
`;

const Drawer = styled.aside<{ $open: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  z-index: 60;
  height: 100dvh;
  width: min(420px, 92vw);
  background: rgba(255, 249, 239, 0.94);
  backdrop-filter: blur(18px) saturate(1.5);
  -webkit-backdrop-filter: blur(18px) saturate(1.5);
  border-left: 1px solid ${({ theme }) => theme.colors.line};
  box-shadow: ${({ theme }) => theme.shadow.lift};
  transform: translateX(${({ $open }) => ($open ? '0' : '105%')});
  transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
  display: flex;
  flex-direction: column;
`;

const Head = styled.div`
  padding: 22px 22px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  h2 {
    font-family: ${({ theme }) => theme.font.display};
    font-size: 25px;
    color: ${({ theme }) => theme.colors.greenDark};
  }
`;

const CloseButton = styled.button`
  border: 2px solid ${({ theme }) => theme.colors.line};
  background: ${({ theme }) => theme.colors.paper};
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
  transition: all 0.2s ease;
  &:hover { transform: rotate(90deg); border-color: ${({ theme }) => theme.colors.yellow}; }
`;

const Items = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 6px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Item = styled.div`
  background: ${({ theme }) => theme.colors.paper};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ItemTop = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  strong { font-size: 15.5px; line-height: 1.3; }
  span { font-weight: 800; color: ${({ theme }) => theme.colors.greenDark}; white-space: nowrap; }
`;

const QtyRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  small { color: ${({ theme }) => theme.colors.muted}; }
`;

const QtyButton = styled.button`
  width: 34px;
  height: 34px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 2px solid ${({ theme }) => theme.colors.green};
  background: transparent;
  color: ${({ theme }) => theme.colors.greenDark};
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
  transition: all 0.15s ease;
  &:hover { background: ${({ theme }) => theme.colors.greenSoft}; }
  &:active { transform: scale(0.9); }
`;

const QtyValue = styled.strong`
  min-width: 26px;
  text-align: center;
  font-size: 17px;
`;

const Empty = styled.div`
  text-align: center;
  padding: 52px 18px;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.6;
  strong {
    display: block;
    font-family: ${({ theme }) => theme.font.display};
    font-size: 21px;
    color: ${({ theme }) => theme.colors.ink};
    margin-bottom: 8px;
  }
`;

const Foot = styled.div`
  padding: 18px 22px 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  background: rgba(255, 255, 255, 0.65);
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 6px;
  span { color: ${({ theme }) => theme.colors.muted}; font-weight: 600; }
  strong {
    font-family: ${({ theme }) => theme.font.display};
    font-size: 28px;
    color: ${({ theme }) => theme.colors.greenDark};
  }
`;

const Note = styled.p`
  font-size: 13.5px;
  color: ${({ theme }) => theme.colors.muted};
  margin-bottom: 16px;
  line-height: 1.5;
`;

const Checkout = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: ${({ theme }) => theme.colors.green};
  color: #fff;
  font-weight: 800;
  font-size: 17px;
  padding: 17px;
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.glowGreen};
  transition: transform 0.2s ease, background 0.2s ease;
  &:hover { transform: translateY(-2px); background: ${({ theme }) => theme.colors.greenDark}; }
  &:active { transform: scale(0.98); }
`;

export function CartDrawer({
  open,
  cart,
  onClose,
  onSetQty,
}: {
  open: boolean;
  cart: CartState;
  onClose: () => void;
  onSetQty: (id: string, qty: number) => void;
}) {
  const items = cartItems(cart);
  return (
    <>
      <Overlay $open={open} onClick={onClose} aria-hidden="true" />
      <Drawer $open={open} aria-hidden={!open} aria-label="Carrinho de compras">
        <Head>
          <h2>Seu pedido</h2>
          <CloseButton onClick={onClose} aria-label="Fechar carrinho">
            ×
          </CloseButton>
        </Head>
        <Items>
          {items.length === 0 ? (
            <Empty>
              <strong>Carrinho vazio por enquanto</strong>
              Adicione produtos do catálogo e finalize pelo WhatsApp da loja.
            </Empty>
          ) : (
            items.map(({ product, qty }) => (
              <Item key={product.id}>
                <ItemTop>
                  <strong>{product.name}</strong>
                  <span>{formatPrice(product.price * qty)}</span>
                </ItemTop>
                <QtyRow>
                  <QtyButton
                    onClick={() => onSetQty(product.id, qty - 1)}
                    aria-label={`Diminuir ${product.name}`}
                  >
                    −
                  </QtyButton>
                  <QtyValue>{qty}</QtyValue>
                  <QtyButton
                    onClick={() => onSetQty(product.id, qty + 1)}
                    aria-label={`Aumentar ${product.name}`}
                  >
                    +
                  </QtyButton>
                  <small>{formatPrice(product.price)} cada</small>
                </QtyRow>
              </Item>
            ))
          )}
        </Items>
        {items.length > 0 && (
          <Foot>
            <TotalRow>
              <span>Total do pedido</span>
              <strong>{formatPrice(cartTotal(cart))}</strong>
            </TotalRow>
            <Note>
              Ao finalizar, o pedido vai pronto para o WhatsApp da Brazil Plus.
              A loja confirma disponibilidade e retirada com você.
            </Note>
            <Checkout
              href={buildWhatsAppUrl(cart, WHATSAPP_NUMBER)}
              target="_blank"
              rel="noreferrer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5z" />
              </svg>
              Finalizar no WhatsApp
            </Checkout>
          </Foot>
        )}
      </Drawer>
    </>
  );
}
