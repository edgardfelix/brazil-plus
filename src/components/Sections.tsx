import styled from 'styled-components';
import { Reveal } from './Reveal';
import { WHATSAPP_NUMBER } from '../data/products';

const Wrap = styled.section`
  max-width: 1180px;
  margin: 0 auto;
  padding: 80px 20px 20px;
`;

const Heading = styled.div`
  text-align: center;
  margin-bottom: 40px;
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

const Steps = styled.ol`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
`;

const Step = styled.li`
  background: ${({ theme }) => theme.colors.paper};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 30px 26px;
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadow.card};
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  &:hover { transform: translateY(-6px); }
  h3 {
    font-family: ${({ theme }) => theme.font.display};
    font-size: 20px;
    margin: 16px 0 8px;
    color: ${({ theme }) => theme.colors.greenDark};
  }
  p { color: ${({ theme }) => theme.colors.muted}; line-height: 1.55; }
`;

const StepNumber = styled.span`
  display: inline-grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.yellow};
  color: ${({ theme }) => theme.colors.ink};
  font-family: ${({ theme }) => theme.font.display};
  font-weight: 800;
  font-size: 24px;
  box-shadow: ${({ theme }) => theme.shadow.glowYellow};
`;

const VisitCard = styled.div`
  margin-top: 24px;
  border-radius: ${({ theme }) => theme.radius.lg};
  background:
    radial-gradient(420px 220px at 90% 0%, rgba(245, 179, 1, 0.35), transparent 65%),
    ${({ theme }) => theme.colors.greenDark};
  color: #fff;
  padding: clamp(34px, 6vw, 56px);
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadow.lift};
  h2 {
    font-family: ${({ theme }) => theme.font.display};
    font-size: clamp(30px, 5vw, 44px);
    letter-spacing: -0.5px;
  }
  p {
    margin: 14px auto 28px;
    max-width: 560px;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.88);
    font-size: 17px;
  }
`;

const VisitButton = styled.a`
  display: inline-block;
  background: ${({ theme }) => theme.colors.yellow};
  color: ${({ theme }) => theme.colors.ink};
  font-weight: 800;
  font-size: 17px;
  padding: 16px 32px;
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.glowYellow};
  transition: transform 0.2s ease;
  &:hover { transform: translateY(-3px); }
  &:active { transform: scale(0.97); }
`;

const Footer = styled.footer`
  margin-top: 80px;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  padding: 36px 20px 44px;
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
  line-height: 1.7;
  strong { color: ${({ theme }) => theme.colors.greenDark}; }
  small { display: block; margin-top: 10px; font-size: 13px; }
`;

export function HowToOrder() {
  const steps = [
    {
      title: 'Escolha no catálogo',
      text: 'Busque pelo nome ou filtre por categoria. Os preços são os mesmos da loja.',
    },
    {
      title: 'Monte o carrinho',
      text: 'Adicione os itens, ajuste as quantidades e veja o total na hora.',
    },
    {
      title: 'Finalize no WhatsApp',
      text: 'O pedido chega pronto para a equipe confirmar e combinar a retirada.',
    },
  ];
  return (
    <Wrap id="como-pedir">
      <Reveal>
        <Heading>
          <h2>Como pedir</h2>
          <p>Três passos e sua compra brasileira está a caminho.</p>
        </Heading>
      </Reveal>
      <Steps>
        {steps.map((step, index) => (
          <Reveal key={step.title} delay={index * 120}>
            <Step>
              <StepNumber>{index + 1}</StepNumber>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Step>
          </Reveal>
        ))}
      </Steps>
    </Wrap>
  );
}

export function Visit() {
  return (
    <Wrap id="visita" style={{ paddingTop: 40 }}>
      <Reveal>
        <VisitCard>
          <h2>Passe na loja ou peça pelo WhatsApp</h2>
          <p>
            Brazil Plus (by Bella's Brasil), mercearia brasileira em Spring, TX,
            na região de Houston. Aberta todos os dias, das 10h às 19h.
          </p>
          <VisitButton
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá, Brazil Plus! Vim pelo site e quero fazer um pedido.')}`}
            target="_blank"
            rel="noreferrer"
          >
            Chamar no WhatsApp
          </VisitButton>
        </VisitCard>
      </Reveal>
    </Wrap>
  );
}

export function SiteFooter() {
  return (
    <Footer>
      <p>
        <strong>Brazil Plus (by Bella's Brasil)</strong>
        <br />
        Açaí e market brasileiro em Spring, TX. Todos os dias, 10h às 19h.
        <br />
        WhatsApp +1 (346) 531-8555
      </p>
      <small>Prévia desenvolvida pela E.F Solutions</small>
    </Footer>
  );
}
