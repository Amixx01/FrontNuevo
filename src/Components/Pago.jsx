import React, { useState } from 'react';
import styled from 'styled-components';
import { CreditCard, Lock } from 'lucide-react';
import CheckoutButton from './CheckoutButton';

export function Pago() {
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvc: '',
    cardHolder: ''
  });

  const handleChange = (e) => {
    let value = e.target.value;
    const name = e.target.name;

    // Formatear número de tarjeta (grupos de 4)
    if (name === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      if (value.length > 19) return;
    }

    // Formatear fecha de expiración (MM/AA)
    if (name === 'expiryDate') {
      value = value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
      }
      if (value.length > 5) return;
    }

    // Limitar CVC a 3 dígitos
    if (name === 'cvc') {
      value = value.replace(/\D/g, '').slice(0, 3);
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Procesando pago:', formData);
    alert('¡Suscripción procesada con éxito!');
  };

  const handleOxxoPay = () => {
    alert('Redirigiendo a OXXO Pay...');
  };

  

  return (
    <PageContainer>
      <Header>
        <Logo src="./Knowly.png" alt="Knowly Logo" />
      </Header>

      <MainContent>
        <SubscriptionTitle>Suscríbete a Knowly Plus</SubscriptionTitle>
        <PriceHighlight>$69.99 MXN por mes</PriceHighlight>

        <ContentGrid>
          {/* Columna Izquierda - Desglose */}
          <BreakdownSection>
            <SectionTitle>Resumen de tu pedido</SectionTitle>
            <BreakdownCard>
              <BreakdownItem>
                <ItemLabel>Suscripción Knowly Plus</ItemLabel>
                <ItemPrice>$69.99</ItemPrice>
              </BreakdownItem>
              <Divider />
              <BreakdownItem>
                <ItemLabel>Subtotal</ItemLabel>
                <ItemPrice>$69.99</ItemPrice>
              </BreakdownItem>
              <BreakdownItem>
                <ItemLabel>Impuestos</ItemLabel>
                <ItemPrice>$00.00</ItemPrice>
              </BreakdownItem>
              <Divider />
              <BreakdownItem total>
                <ItemLabel>Total</ItemLabel>
                <ItemPrice>$69.99</ItemPrice>
              </BreakdownItem>
            </BreakdownCard>
            <SecurityNote>
              <Lock size={14} />
              <span>Pago 100% seguro y encriptado</span>
            </SecurityNote>
          </BreakdownSection>

          {/* Columna Derecha - Formulario de Pago */}
          <PaymentSection>
            <SectionTitle>Método de pago</SectionTitle>
            <PaymentCard>
              <FormContainer onSubmit={handleSubmit}>
                <Label>Número de tarjeta</Label>
                <InputGroup>
                  <IconWrapper>
                    <CreditCard size={18} />
                  </IconWrapper>
                  <Input
                    type="text"
                    name="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    required
                  />
                </InputGroup>

                <InputRow>
                  <InputColumn>
                    <Label>Fecha de expiración</Label>
                    <Input
                      type="text"
                      name="expiryDate"
                      placeholder="MM/AA"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      required
                    />
                  </InputColumn>
                  <InputColumn>
                    <Label>CVC</Label>
                    <Input
                      type="text"
                      name="cvc"
                      placeholder="123"
                      value={formData.cvc}
                      onChange={handleChange}
                      required
                    />
                  </InputColumn>
                </InputRow>

                <Label>Nombre del titular</Label>
                <Input
                  type="text"
                  name="cardHolder"
                  placeholder="Como aparece en la tarjeta"
                  value={formData.cardHolder}
                  onChange={handleChange}
                  required
                />

                <SubscribeButton type="submit">
                  Suscribirse
                </SubscribeButton>
              </FormContainer>

              <Divider style={{ margin: '1.5rem 0' }} />

              <AlternativePayment>
                <AlternativeLabel>O paga con otros métodos</AlternativeLabel>
                
                <CheckoutButton 
                 amount="69.99"
                 currency="MXN"
                 onSuccess={(data) => console.log('Pago exitoso:', data)}
                 onCancel={() => console.log('Pago cancelado')}
                />

                <OxxoButton type="button" onClick={handleOxxoPay}>
                  <OxxoLogo>OXXO</OxxoLogo>
                  <span>Pagar con OXXO</span>
                </OxxoButton>
              </AlternativePayment>
            </PaymentCard>
          </PaymentSection>
        </ContentGrid>
      </MainContent>
    </PageContainer>
  );
}

export default Pago;

// 🎨 Styled Components

const PageContainer = styled.div`
  min-height: 100vh;
  background: #ffffffff;
  padding: 0;
  width: 100%;
`;

const Header = styled.header`
  max-width: 100%;
  padding: 2rem;
  border-bottom: 1px solid #e5e7eb;
`;

const Logo = styled.img`
  width: 180px;
  height: auto;
`;

const MainContent = styled.main`
  max-width: 100%;
  padding: 3rem 2rem;
`;

const SubscriptionTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  text-align: center;
`;

const PriceHighlight = styled.p`
  font-size: 1.8rem;
  font-weight: bold;
  color: #29c5f6;
  text-align: center;
  margin-bottom: 3rem;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 3rem;
  max-width: 1400px;
  margin: 0 auto;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const BreakdownSection = styled.section``;

const PaymentSection = styled.section``;

const SectionTitle = styled.h2`
  font-size: 1.3rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1rem;
`;

const BreakdownCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const PaymentCard = styled.div`
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const BreakdownItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  font-size: ${props => props.total ? '1.2rem' : '1rem'};
  font-weight: ${props => props.total ? 'bold' : 'normal'};
  color: ${props => props.total ? '#2c3e50' : '#555'};
`;

const ItemLabel = styled.span``;

const ItemPrice = styled.span`
  font-weight: 600;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #e0e0e0;
  margin: 0.5rem 0;
`;

const SecurityNote = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.5rem;
  padding: 1rem;
  background: #f0f9ff;
  border-radius: 8px;
  color: #0284c7;
  font-size: 0.9rem;
  
  svg {
    flex-shrink: 0;
  }
`;

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Label = styled.label`
  font-weight: 600;
  font-size: 0.9rem;
  color: #2c3e50;
  margin-bottom: 0.3rem;
`;

const InputGroup = styled.div`
  position: relative;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 12px 12px 40px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.2s;
  box-sizing: border-box;
  
  &:focus {
    outline: none;
    border-color: #29c5f6;
  }
  
  &::placeholder {
    color: #9ca3af;
  }
`;

const IconWrapper = styled.div`
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  pointer-events: none;
`;

const InputRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
`;

const InputColumn = styled.div`
  display: flex;
  flex-direction: column;
  
  ${Input} {
    padding: 12px;
  }
`;

const SubscribeButton = styled.button`
  background: #6CBF40;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  margin-top: 1rem;
  transition: background 0.2s;
  
  &:hover {
    background: #5da635;
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const AlternativePayment = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const AlternativeLabel = styled.p`
  color: #6b7280;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
`;

const PayPalButton = styled.button`
  width: 100%;
  background: #0070BA;
  border: 2px solid #003087;
  color: white;
  padding: 14px;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.2s;
  
  &:hover {
    background: #005ea6;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }
`;

const PayPalLogo = styled.span`
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: white;
`;

const OxxoButton = styled.button`
  width: 100%;
  background: #fff;
  border: 2px solid #FFD100;
  color: #E20714;
  padding: 14px;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.2s;
  
  &:hover {
    background: #FFF9E6;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
`;

const OxxoLogo = styled.span`
  font-size: 1.3rem;
  font-weight: 900;
  letter-spacing: 1px;
  background: linear-gradient(135deg, #E20714 0%, #FFD100 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;