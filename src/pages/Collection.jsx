import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { trendingCollections, generateNFTs } from '../data/mockData';
import NFTCard from '../components/NFTCard';
import { PageWrapper, Container, Button, Badge, EncryptedBadge, StatBox } from '../components/UI';

const Banner = styled.div`
  height: 280px;
  overflow: hidden;
  position: relative;
  margin-top: -20px;

  img {
    width: 100%; height: 100%; object-fit: cover;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 60%;
    background: linear-gradient(to top, ${({ theme }) => theme.colors.bg}, transparent);
  }
`;

const CollectionHeader = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  margin-top: -60px;
  position: relative;
  z-index: 2;
`;

const Avatar = styled.img`
  width: 96px;
  height: 96px;
  border-radius: ${({ theme }) => theme.radii.lg};
  border: 3px solid ${({ theme }) => theme.colors.primary};
  object-fit: cover;
  box-shadow: 0 0 24px ${({ theme }) => theme.colors.primaryGlow};
  margin-bottom: 16px;
`;

const CollectionMeta = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 24px;
`;

const CollectionInfo = styled.div``;

const CollectionName = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(26px, 4vw, 40px);
  font-weight: 700;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const CreatorRow = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 12px;

  span { color: ${({ theme }) => theme.colors.accent}; font-family: ${({ theme }) => theme.fonts.mono}; }
`;

const Description = styled.p`
  font-size: 15px;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 600px;
  line-height: 1.7;
`;

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  margin: 28px 0;

  @media (max-width: 768px) { grid-template-columns: repeat(3, 1fr); }
`;

const FilterBar = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`;

const FilterPill = styled.button`
  padding: 8px 16px;
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
  border: 1px solid ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.border};
  background: ${({ $active, theme }) => $active ? theme.colors.primaryGlow : 'transparent'};
  color: ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.textMuted};

  &:hover { border-color: ${({ theme }) => theme.colors.primary}; color: ${({ theme }) => theme.colors.primary}; }
`;

const NFTGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
`;

const TraitsPanel = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
`;

const TraitTag = styled.div`
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: 6px 14px;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export default function CollectionPage() {
  const { id } = useParams();
  const collection = trendingCollections.find(c => c.id === id) || trendingCollections[0];
  const nfts = generateNFTs(collection.id, 20);

  return (
    <PageWrapper style={{ paddingTop: 68 }}>
      <Banner>
        <img src={collection.banner} alt={collection.name} />
      </Banner>

      <CollectionHeader>
        <Avatar src={collection.image} alt={collection.name} />

        <CollectionMeta>
          <CollectionInfo>
            <CollectionName>
              {collection.name}
              <Badge $type="accent">✓ Verified</Badge>
              <EncryptedBadge>🔒 FHE</EncryptedBadge>
            </CollectionName>
            <CreatorRow>by <span>{collection.creator}</span></CreatorRow>
            <Description>{collection.description}</Description>
          </CollectionInfo>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Button $variant="outline" $size="sm">♡ Watchlist</Button>
            <Button $variant="outline" $size="sm">⋯ Share</Button>
            <Button $size="sm">Mint / Buy</Button>
          </div>
        </CollectionMeta>

        <StatsRow>
          <StatBox>
            <div className="label">Floor Price</div>
            <div className="value">{collection.floorPrice} ETH</div>
            <div className="sub" style={{ color: collection.changePositive ? '#10B981' : '#EF4444' }}>
              {collection.change} 24h
            </div>
          </StatBox>
          <StatBox>
            <div className="label">Total Volume</div>
            <div className="value">{collection.volume} ETH</div>
          </StatBox>
          <StatBox>
            <div className="label">Items</div>
            <div className="value">{collection.items.toLocaleString()}</div>
          </StatBox>
          <StatBox>
            <div className="label">Owners</div>
            <div className="value">{collection.owners.toLocaleString()}</div>
          </StatBox>
          <StatBox>
            <div className="label">Listed</div>
            <div className="value">{collection.listed}</div>
          </StatBox>
        </StatsRow>
      </CollectionHeader>

      <Container style={{ paddingTop: 20 }}>
        <FilterBar>
          <FilterPill $active>All Items</FilterPill>
          <FilterPill>Listed</FilterPill>
          <FilterPill>On Auction</FilterPill>
          <FilterPill>New</FilterPill>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
            <FilterPill>Sort: Price ↑</FilterPill>
          </div>
        </FilterBar>

        <TraitsPanel>
          {['Background', 'Fur', 'Eyes', 'Mouth', 'Hat', 'Accessory'].map(t => (
            <TraitTag key={t}>{t}</TraitTag>
          ))}
        </TraitsPanel>

        <NFTGrid>
          {nfts.map(nft => (
            <NFTCard key={nft.id} nft={nft} collectionId={collection.id} />
          ))}
        </NFTGrid>
      </Container>
    </PageWrapper>
  );
}
