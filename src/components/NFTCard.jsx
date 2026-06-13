import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { Card, PriceTag, Badge } from './UI';

const lockPulse = keyframes`
  0%, 100% { opacity: 0.8; }
  50% { opacity: 1; filter: drop-shadow(0 0 6px rgba(6,182,212,0.8)); }
`;

const NFTImg = styled.div`
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  .lock {
    position: absolute;
    top: 10px;
    right: 10px;
    font-size: 18px;
    animation: ${lockPulse} 2s ease-in-out infinite;
    filter: drop-shadow(0 0 4px rgba(6,182,212,0.6));
  }

  .overlay {
    position: absolute;
    inset: 0;
    background: rgba(10, 14, 26, 0.75);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.25s;
    gap: 10px;
  }
`;

const ActionBtn = styled.button`
  background: ${({ $primary, theme }) => $primary
    ? `linear-gradient(135deg, ${theme.colors.primary}, #4F46E5)`
    : theme.colors.bgCard};
  color: white;
  border: 1px solid ${({ $primary, theme }) => $primary ? 'transparent' : theme.colors.border};
  padding: 9px 18px;
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 13px;
  font-weight: 600;
  font-family: ${({ theme }) => theme.fonts.display};
  cursor: pointer;
  transition: all 0.2s;
  &:hover { transform: scale(1.05); }
`;

const CardContent = styled.div`
  padding: 14px;
`;

const NFTName = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 10px;
  color: ${({ theme }) => theme.colors.text};
`;

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const PriceLabel = styled.div`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textDim};
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin-bottom: 2px;
`;

const RarityColor = {
  Common: '#94A3B8',
  Uncommon: '#34D399',
  Rare: '#60A5FA',
  Epic: '#A78BFA',
  Legendary: '#FBBF24',
};

const StyledCard = styled(Card)`
  &:hover ${NFTImg} img { transform: scale(1.06); }
  &:hover ${NFTImg} .overlay { opacity: 1; }
`;

export default function NFTCard({ nft, collectionId }) {
  const linkTo = `/collection/${collectionId || nft.collectionId}/nft/${nft.id}`;

  return (
    <StyledCard>
      <Link to={linkTo}>
        <NFTImg>
          <img src={nft.image} alt={nft.name} loading="lazy" />
          <span className="lock">🔒</span>
          <div className="overlay">
            <ActionBtn $primary>Buy Now</ActionBtn>
          </div>
        </NFTImg>
      </Link>
      <CardContent>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <NFTName>{nft.name}</NFTName>
          <span style={{ fontSize: 11, fontWeight: 600, color: RarityColor[nft.rarity] || '#94A3B8' }}>
            {nft.rarity}
          </span>
        </div>
        <PriceRow>
          <div>
            <PriceLabel>Price</PriceLabel>
            <PriceTag>{nft.price} ETH</PriceTag>
          </div>
          {nft.listed && (
            <Badge $type="accent">Listed</Badge>
          )}
        </PriceRow>
      </CardContent>
    </StyledCard>
  );
}
