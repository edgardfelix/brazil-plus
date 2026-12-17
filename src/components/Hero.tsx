import styled from 'styled-components';
import { productImages } from '../data/productImages';
import { floaty, shine } from '../styles/GlobalStyle';
import { useParallax } from '../hooks/useReveal';

const Section = styled.section`
  position: relative;
  overflow: hidden;
  padding: 132px 20px 64px;
  text-align: center;
  background:
    radial-gradient(560px 320px at 12% 8%, rgba(245, 179, 1, 0.28), transparent 65%),
    radial-gradient(640px 380px at 88% 0%, rgba(11, 110, 60, 0.22), transparent 65%),
    ${({ theme }) => theme.colors.cream};
`;

const Orb = styled.div<{ $size: number; $color: string; $top: string; $left: string; $delay: number }>`
  position: absolute;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  top: ${({ $top }) => $top};
  left: ${({ $left }) => $left};
  border-radius: 46% 54% 58% 42% / 48% 42% 58% 52%;
  background: ${({ $color }) => $color};
  opacity: 0.55;
  animation: ${floaty} 7s ease-in-out ${({ $delay }) => $delay}s infinite;
  pointer-events: none;
`;

const Ring = styled.div<{ $top: string; $right: string }>`
  position: absolute;
  width: 150px;
  height: 150px;
  top: ${({ $top }) => $top};
  right: ${({ $right }) => $right};
  border: 14px solid rgba(59, 31, 78, 0.16);
  border-radius: 50%;
  animation: ${floaty} 9s ease-in-out infinite;
  pointer-events: none;
`;

const Content = styled.div`
  position: relative;
  max-width: 860px;
  margin: 0 auto;
`;

const Eyebrow = styled.p`
  display: inline-block;
  font-weight: 700;
  letter-spacing: 2.4px;
  text-transform: uppercase;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.greenDark};
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 8px 14px;
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.font.display};
  font-size: clamp(42px, 8.4vw, 82px);
  line-height: 1.02;
  letter-spacing: -1px;
  margin: 26px 0 20px;
  color: ${({ theme }) => theme.colors.greenDark};
  .plus {
    color: ${({ theme }) => theme.colors.yellow};
    text-shadow: 0 4px 24px rgba(245, 179, 1, 0.55);
  }
  .acai {
    background: linear-gradient(
      100deg,
      ${({ theme }) => theme.colors.acai} 20%,
      #7a4a9e 40%,
      ${({ theme }) => theme.colors.acai} 60%
    );
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: ${shine} 5s linear infinite;
  }
`;

const Sub = styled.p`
  font-size: clamp(17px, 2.6vw, 21px);
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.muted};
  max-width: 620px;
  margin: 0 auto 34px;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  justify-content: center;
`;

const Primary = styled.a`
  background: ${({ theme }) => theme.colors.green};
  color: #fff;
  font-weight: 800;
  font-size: 17px;
  padding: 16px 30px;
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.glowGreen};
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  &:hover { transform: translateY(-3px); }
  &:active { transform: scale(0.97); }
`;

const Secondary = styled.a`
  background: rgba(255, 255, 255, 0.8);
  color: ${({ theme }) => theme.colors.greenDark};
  font-weight: 800;
  font-size: 17px;
  padding: 16px 30px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 2px solid ${({ theme }) => theme.colors.green};
  transition: transform 0.2s ease, background 0.2s ease;
  &:hover { transform: translateY(-3px); background: ${({ theme }) => theme.colors.greenSoft}; }
`;

const InfoRow = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 34px;
  justify-content: center;
  margin-top: 46px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
  li { display: flex; align-items: center; gap: 9px; }
  svg { color: ${({ theme }) => theme.colors.green}; }
`;


const Featured = styled.div`
  display: flex;
  gap: 14px;
  justify-content: center;
  margin: 44px auto 0;
  max-width: 760px;
  figure {
    flex: 1;
    max-width: 170px;
    background: #fff;
    border: 1px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radius.md};
    overflow: hidden;
    box-shadow: ${({ theme }) => theme.shadow.card};
  }
  img { width: 100%; aspect-ratio: 1; object-fit: cover; display: block; }
  figcaption { font-weight: 700; font-size: 13.5px; padding: 9px 6px; color: ${({ theme }) => theme.colors.greenDark}; }
  @media (max-width: 560px) { gap: 9px; figcaption { font-size: 12px; } }
`;

const Chips = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  justify-content: center;
  margin-top: 26px;
  a {
    font-weight: 700;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.greenDark};
    background: #fff;
    border: 2px solid ${({ theme }) => theme.colors.line};
    border-radius: ${({ theme }) => theme.radius.sm};
    padding: 8px 14px;
  }
  a:hover { border-color: ${({ theme }) => theme.colors.green}; }
`;

export function Hero() {
  const offset = useParallax(0.22);
  const offsetSlow = useParallax(0.1);
  return (
    <Section id="inicio">
      <div style={{ transform: `translateY(${offset}px)` }} aria-hidden="true">
        <Orb $size={120} $color="#F5B301" $top="90px" $left="4%" $delay={0} />
        <Orb $size={64} $color="#0B6E3C" $top="330px" $left="10%" $delay={1.4} />
      </div>
      <div style={{ transform: `translateY(${offsetSlow}px)` }} aria-hidden="true">
        <Ring $top="120px" $right="5%" />
        <Orb $size={84} $color="#3B1F4E" $top="400px" $left="86%" $delay={0.7} />
      </div>
      <Content>
        <Eyebrow>Spring, Texas • by Bella's Brasil</Eyebrow>
        <Title>
          Matou a saudade?
          <br />
          Tem Brasil<span className="plus">+</span> <span className="acai">açaí</span> aqui
        </Title>
        <Sub>
          Coxinha, pão de queijo, guaraná e açaí com preço na tela.
          Monte o pedido em 1 minuto e finalize no WhatsApp.
        </Sub>
        <Actions>
          <Primary href="#catalogo">Pedir agora pelo catálogo</Primary>
          <Secondary href="#como-pedir">Como pedir</Secondary>
        </Actions>
        <InfoRow>
          <li>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            Todos os dias, 10h às 19h
          </li>
          <li>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" /><circle cx="12" cy="10" r="2.6" /></svg>
            Spring, TX, região de Houston
          </li>
          <li>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5z" /></svg>
            54 produtos com foto e preço
          </li>
        </InfoRow>
        <Featured aria-label="Destaques da loja">
          <figure><img src={productImages["coxinha-de-frango-c-catupiry-1-2kg"]} alt="Coxinha de frango com catupiry" width={480} height={480} loading="eager" decoding="async" /><figcaption>Coxinha c/ catupiry</figcaption></figure>
          <figure><img src={productImages["acai-zero-acucar-500ml"]} alt="Açaí zero açúcar 500ml" width={480} height={480} loading="eager" decoding="async" /><figcaption>Açaí 500ml</figcaption></figure>
          <figure><img src={productImages["pao-de-queijo-1kg"]} alt="Pão de queijo 1kg" width={480} height={480} loading="eager" decoding="async" /><figcaption>Pão de queijo</figcaption></figure>
          <figure><img src={productImages["guarana-antarctica-diet"]} alt="Guaraná Antarctica Diet" width={480} height={480} loading="eager" decoding="async" /><figcaption>Guaraná Diet</figcaption></figure>
        </Featured>
        <Chips aria-label="Categorias">
          <a href="#catalogo">Farinhas</a>
          <a href="#catalogo">Frios e churrasco</a>
          <a href="#catalogo">Salgadinhos de festa</a>
          <a href="#catalogo">Polpa e açaí</a>
          <a href="#catalogo">Mercearia</a>
        </Chips>
      </Content>
    </Section>
  );
}
