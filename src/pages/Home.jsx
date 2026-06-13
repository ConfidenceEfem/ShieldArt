import { Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { trendingCollections, drops } from '../data/mockData';
import CollectionCard from '../components/CollectionCard';
import { Button, SectionTitle, Container, PageWrapper, EncryptedBadge, Badge } from '../components/UI';

const floatAnim = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  33% { transform: translateY(-12px) rotate(2deg); }
  66% { transform: translateY(-6px) rotate(-1deg); }
`;

const Hero = styled.section`
  min-height: 90vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  padding: 60px 24px;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 80% 60% at 50% 40%, rgba(124,58,237,0.15) 0%, transparent 70%),
                radial-gradient(ellipse 50% 40% at 80% 60%, rgba(6,182,212,0.08) 0%, transparent 60%);
    pointer-events: none;
  }
`;

const HeroInner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const HeroLeft = styled.div`
  animation: fadeIn 0.7s ease forwards;
`;

const EyeBrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(124,58,237,0.12);
  border: 1px solid rgba(124,58,237,0.3);
  border-radius: 100px;
  padding: 6px 16px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 24px;
  letter-spacing: 0.5px;
`;

const HeroTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(40px, 6vw, 72px);
  font-weight: 700;
  line-height: 1.08;
  margin-bottom: 20px;
  color: ${({ theme }) => theme.colors.text};

  span.gradient {
    background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const HeroSub = styled.p`
  font-size: clamp(15px, 2vw, 18px);
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.7;
  max-width: 480px;
  margin-bottom: 36px;
`;

const HeroCTA = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
`;

const HeroStats = styled.div`
  display: flex;
  gap: 36px;
  margin-top: 48px;
  padding-top: 36px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const HeroStat = styled.div`
  .val {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 28px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
  }
  .lbl {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.textDim};
    margin-top: 2px;
  }
`;

const HeroRight = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FeaturedCard = styled(Link)`
  display: block;
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  animation: ${floatAnim} 6s ease-in-out infinite;
  box-shadow: 0 20px 60px rgba(124,58,237,0.2);
  transition: box-shadow 0.3s;

  &:hover { box-shadow: 0 24px 80px rgba(124,58,237,0.35); }
`;

const FeaturedImg = styled.div`
  aspect-ratio: 4/3;
  overflow: hidden;
  position: relative;

  img { width: 100%; height: 100%; object-fit: cover; }

  .fhe-tag {
    position: absolute;
    bottom: 12px;
    left: 12px;
    background: rgba(10,14,26,0.85);
    border: 1px solid rgba(6,182,212,0.5);
    border-radius: 100px;
    padding: 4px 12px;
    font-size: 11px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.accent};
    letter-spacing: 0.5px;
    display: flex;
    align-items: center;
    gap: 5px;
  }
`;

const FeaturedInfo = styled.div`
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const FeaturedName = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 700;
  font-size: 18px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 4px;
`;

const FeaturedFloor = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-family: ${({ theme }) => theme.fonts.mono};
`;

const BuyNowBtn = styled.button`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, #4F46E5);
  color: white;
  padding: 10px 22px;
  border-radius: ${({ theme }) => theme.radii.full};
  font-weight: 600;
  font-size: 14px;
  font-family: ${({ theme }) => theme.fonts.display};
  cursor: pointer;
  transition: all 0.2s;
  &:hover { transform: scale(1.05); }
`;

const TrendingSection = styled.section`
  padding: 60px 0;
`;

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const DropsSection = styled.section`
  padding: 60px 0;
`;

const DropGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
`;

const DropCard = styled(Link)`
  display: block;
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  transition: all 0.25s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(124,58,237,0.2);
  }
`;

const DropImg = styled.div`
  aspect-ratio: 16/9;
  overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
  &:hover img { transform: scale(1.05); }
`;

const DropInfo = styled.div`
  padding: 18px 20px;
`;

const DropName = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 17px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 6px;
`;

const DropMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 4px;
  background: ${({ theme }) => theme.colors.bgElevated};
  border-radius: 2px;
  margin: 12px 0 6px;
  overflow: hidden;

  .fill {
    height: 100%;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
    border-radius: 2px;
    transition: width 0.3s;
  }
`;

const FHESection = styled.section`
  padding: 80px 0;
  background: linear-gradient(135deg, rgba(124,58,237,0.06), rgba(6,182,212,0.04));
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin: 40px 0;
`;

const FHEGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 40px;

  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const FHECard = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 28px 24px;
  text-align: center;

  .icon {
    font-size: 36px;
    margin-bottom: 16px;
    display: block;
  }

  h3 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 18px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 10px;
  }

  p {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.6;
  }
`;

export default function Home() {
  const featured = trendingCollections[0];
  const mintPct = (2847 / 5000) * 100;

  return (
    <PageWrapper>
      <Hero>
        <HeroInner>
          <HeroLeft>
            <EyeBrow>🔒 Fully Homomorphic Encryption · Sepolia Testnet</EyeBrow>
            <HeroTitle>
              Trade NFTs in<br />
              <span className="gradient">Complete Privacy</span>
            </HeroTitle>
            <HeroSub>
              ShadeMarket is the first NFT marketplace where your bids, offers, and ownership
              are encrypted on-chain using Zama's FHE technology. No one sees your moves.
            </HeroSub>
            <HeroCTA>
              <Button as={Link} to="/explore" $size="lg">Explore NFTs</Button>
              <Button as={Link} to="/launch" $variant="outline" $size="lg">Launch Collection</Button>
            </HeroCTA>
            <HeroStats>
              <HeroStat><div className="val">24K+</div><div className="lbl">NFTs Encrypted</div></HeroStat>
              <HeroStat><div className="val">1.2K</div><div className="lbl">Collections</div></HeroStat>
              <HeroStat><div className="val">8.4K</div><div className="lbl">Traders</div></HeroStat>
            </HeroStats>
          </HeroLeft>
          <HeroRight>
            <FeaturedCard to={`/collection/${featured.id}`}>
              <FeaturedImg>
                <img src={featured.image} alt={featured.name} />
                <div className="fhe-tag">🔒 FHE Encrypted</div>
              </FeaturedImg>
              <FeaturedInfo>
                <div>
                  <FeaturedName>{featured.name}</FeaturedName>
                  <FeaturedFloor>Floor {featured.floorPrice} ETH · {featured.items.toLocaleString()} items</FeaturedFloor>
                </div>
                <BuyNowBtn>Buy Now</BuyNowBtn>
              </FeaturedInfo>
            </FeaturedCard>
          </HeroRight>
        </HeroInner>
      </Hero>

      <TrendingSection>
        <Container>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
            <SectionTitle style={{ marginBottom: 0 }}>
              <h2>Trending Collections</h2>
              <p>Ranked by volume in the last 24 hours</p>
            </SectionTitle>
            <Button as={Link} to="/explore" $variant="outline" $size="sm">View All →</Button>
          </div>
          <TwoCol>
            {trendingCollections.slice(0, 3).map((c, i) => (
              <CollectionCard key={c.id} collection={c} rank={i + 1} />
            ))}
            {trendingCollections.slice(3, 6).map((c, i) => (
              <CollectionCard key={c.id} collection={c} rank={i + 4} />
            ))}
          </TwoCol>
        </Container>
      </TrendingSection>

      <FHESection>
        <Container>
          <SectionTitle style={{ textAlign: 'center' }}>
            <h2>Why Fully Homomorphic Encryption?</h2>
            <p>Zama's FHE lets the blockchain compute on encrypted data — your trades stay private, always.</p>
          </SectionTitle>
          <FHEGrid>
            <FHECard>
              <span className="icon">🔐</span>
              <h3>Encrypted Ownership</h3>
              <p>Your NFT ownership is stored in encrypted form. Only you can prove you own an asset — the chain never exposes it publicly.</p>
            </FHECard>
            <FHECard>
              <span className="icon">🕵️</span>
              <h3>Private Bidding</h3>
              <p>Place bids without broadcasting your price. The marketplace resolves auctions using FHE — no one sees losing bids.</p>
            </FHECard>
            <FHECard>
              <span className="icon">⛓</span>
              <h3>On-Chain Privacy</h3>
              <p>Everything runs on Sepolia testnet. No off-chain services or trusted parties — privacy is enforced by cryptography, not promises.</p>
            </FHECard>
          </FHEGrid>
        </Container>
      </FHESection>

      <DropsSection>
        <Container>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
            <SectionTitle style={{ marginBottom: 0 }}>
              <h2>Live & Upcoming Drops</h2>
              <p>Encrypted mints with hidden traits</p>
            </SectionTitle>
            <Button as={Link} to="/drops" $variant="outline" $size="sm">All Drops →</Button>
          </div>
          <DropGrid>
            {drops.map(d => (
              <DropCard key={d.id} to={`/drops/${d.id}`}>
                <DropImg><img src={d.image} alt={d.name} /></DropImg>
                <DropInfo>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                    <DropName>{d.name}</DropName>
                    <Badge $type={d.status === 'Live' ? 'success' : 'primary'}>{d.status}</Badge>
                  </div>
                  <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 10 }}>{d.description}</p>
                  {d.status === 'Live' && (
                    <>
                      <ProgressBar>
                        <div className="fill" style={{ width: `${(d.minted / d.total) * 100}%` }} />
                      </ProgressBar>
                      <span style={{ fontSize: 12, color: '#64748B' }}>{d.minted.toLocaleString()} / {d.total.toLocaleString()} minted</span>
                    </>
                  )}
                  <DropMeta>
                    <span style={{ fontSize: 14, fontWeight: 700, fontFamily: 'Space Mono', color: '#F1F5F9' }}>{d.price}</span>
                    <span style={{ fontSize: 12, color: '#64748B' }}>
                      {d.status === 'Live' ? `Ends in ${d.endsIn}` : `Starts in ${d.startsIn}`}
                    </span>
                  </DropMeta>
                </DropInfo>
              </DropCard>
            ))}
          </DropGrid>
        </Container>
      </DropsSection>
    </PageWrapper>
  );
}
