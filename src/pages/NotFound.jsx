import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { PageWrapper, Container, Button } from '../components/UI';

const floatAnim = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-16px); }
`;

const Wrap = styled.div`
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
`;

const Icon = styled.div`
  font-size: 80px;
  margin-bottom: 24px;
  animation: ${floatAnim} 3s ease-in-out infinite;
  display: block;
`;

const Code = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: clamp(72px, 14vw, 120px);
  font-weight: 700;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
  margin-bottom: 16px;
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(20px, 3vw, 28px);
  font-weight: 700;
  margin-bottom: 12px;
`;

const Sub = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 16px;
  margin-bottom: 32px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
`;

export default function NotFound() {
  return (
    <PageWrapper>
      <Container>
        <Wrap>
          <div>
            <Icon>🔒</Icon>
            <Code>404</Code>
            <Title>This Page is Encrypted… or Missing</Title>
            <Sub>
              The page you're looking for doesn't exist, has been moved, or is hidden behind an FHE encryption layer.
            </Sub>
            <Actions>
              <Button as={Link} to="/" $size="lg">← Back to Home</Button>
              <Button as={Link} to="/explore" $variant="outline" $size="lg">Explore NFTs</Button>
            </Actions>
          </div>
        </Wrap>
      </Container>
    </PageWrapper>
  );
}
