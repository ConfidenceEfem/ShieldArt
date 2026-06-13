import { Link } from 'react-router-dom';
import styled from 'styled-components';

const FooterWrapper = styled.footer`
  background: ${({ theme }) => theme.colors.bgCard};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding: 48px 24px 32px;
  margin-top: 80px;
`;

const Inner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr);
  gap: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Brand = styled.div`
  .logo {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 12px;
    span.s { color: ${({ theme }) => theme.colors.primary}; }
    span.m { color: ${({ theme }) => theme.colors.accent}; }
  }
  p {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.7;
    max-width: 280px;
    margin-bottom: 20px;
  }
`;

const ZamaBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: linear-gradient(90deg, rgba(124,58,237,0.15), rgba(6,182,212,0.15));
  border: 1px solid rgba(124,58,237,0.3);
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.accent};
`;

const ColTitle = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 700;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 16px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
`;

const FootLink = styled(Link)`
  display: block;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 10px;
  transition: color 0.15s;

  &:hover { color: ${({ theme }) => theme.colors.text}; }
`;

const Bottom = styled.div`
  max-width: 1280px;
  margin: 32px auto 0;
  padding-top: 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textDim};

  .chain {
    display: flex;
    align-items: center;
    gap: 6px;
    color: ${({ theme }) => theme.colors.success};
    font-weight: 600;
  }
`;

const Dot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.success};
  display: inline-block;
  box-shadow: 0 0 6px ${({ theme }) => theme.colors.success};
`;

export default function Footer() {
  return (
    <FooterWrapper>
      <Inner>
        <Brand>
          <div className="logo">🔒 <span className="s">Shade</span><span className="m">Market</span></div>
          <p>The first fully encrypted NFT marketplace on Sepolia. Powered by Zama's Fully Homomorphic Encryption — trade privately, own truly.</p>
          <ZamaBadge>⚙ Powered by Zama FHE</ZamaBadge>
        </Brand>

        <div>
          <ColTitle>Marketplace</ColTitle>
          <FootLink to="/explore">Explore NFTs</FootLink>
          <FootLink to="/drops">Drops</FootLink>
          <FootLink to="/activity">Activity</FootLink>
          <FootLink to="/launch">Launch Collection</FootLink>
          <FootLink to="/list">List NFT</FootLink>
        </div>

        <div>
          <ColTitle>Account</ColTitle>
          <FootLink to="/profile">My Profile</FootLink>
          <FootLink to="/my-nfts">My NFTs</FootLink>
          <FootLink to="/settings">Settings</FootLink>
          <FootLink to="/offers">My Offers</FootLink>
        </div>

        <div>
          <ColTitle>Resources</ColTitle>
          <FootLink to="/learn">Learn FHE</FootLink>
          <FootLink to="/docs">Docs</FootLink>
          <FootLink to="/faq">FAQ</FootLink>
          <FootLink to="/terms">Terms</FootLink>
          <FootLink to="/privacy">Privacy</FootLink>
        </div>
      </Inner>

      <Bottom>
        <span>© 2025 ShadeMarket. Built on Sepolia Testnet.</span>
        <div className="chain">
          <Dot /> Live on Sepolia
        </div>
      </Bottom>
    </FooterWrapper>
  );
}
