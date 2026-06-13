import { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { generateNFTs, recentActivity, trendingCollections } from '../data/mockData';
import NFTCard from '../components/NFTCard';
import { PageWrapper, Container, Button, Badge, StatBox } from '../components/UI';
import { useWallet } from '../context/WalletContext';

const Banner = styled.div`
  height: 240px;
  background: linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2));
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: url('https://picsum.photos/seed/profilebanner/1400/300') center/cover;
    opacity: 0.3;
  }
`;

const ProfileHeader = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  margin-top: -56px;
  position: relative;
  z-index: 2;
  margin-bottom: 32px;
`;

const AvatarWrap = styled.div`
  position: relative;
  display: inline-block;
  margin-bottom: 16px;
`;

const Avatar = styled.div`
  width: 96px; height: 96px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
  border: 3px solid ${({ theme }) => theme.colors.bg};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  box-shadow: 0 0 24px ${({ theme }) => theme.colors.primaryGlow};
`;

const VerifiedBadge = styled.div`
  position: absolute;
  bottom: 4px; right: 4px;
  width: 24px; height: 24px;
  background: ${({ theme }) => theme.colors.success};
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px;
  border: 2px solid ${({ theme }) => theme.colors.bg};
`;

const ProfileMeta = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
`;

const ProfileName = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 28px; font-weight: 700;
  margin-bottom: 6px;
`;

const AddressChip = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.full};
  padding: 5px 14px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 12px;
  cursor: pointer;
  width: fit-content;

  &:hover { border-color: ${({ theme }) => theme.colors.accent}; color: ${({ theme }) => theme.colors.accent}; }
`;

const Bio = styled.p`
  font-size: 14px; color: ${({ theme }) => theme.colors.textMuted};
  max-width: 480px; line-height: 1.6; margin-bottom: 16px;
`;

const SocialRow = styled.div`
  display: flex;
  gap: 8px;
`;

const SocialBtn = styled.a`
  display: flex; align-items: center; gap: 6px;
  padding: 6px 14px;
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 13px; color: ${({ theme }) => theme.colors.textMuted};
  transition: all 0.15s;
  &:hover { border-color: ${({ theme }) => theme.colors.accent}; color: ${({ theme }) => theme.colors.accent}; }
`;

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 32px;

  @media (max-width: 768px) { grid-template-columns: repeat(2, 1fr); }
`;

const Tabs = styled.div`
  display: flex;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 28px;
  gap: 0;
`;

const TabBtn = styled.button`
  padding: 12px 20px;
  font-size: 14px; font-weight: 600;
  cursor: pointer;
  color: ${({ $active, theme }) => $active ? theme.colors.text : theme.colors.textMuted};
  border-bottom: 2px solid ${({ $active, theme }) => $active ? theme.colors.primary : 'transparent'};
  transition: all 0.15s;
  background: none;
  font-family: ${({ theme }) => theme.fonts.display};
  &:hover { color: ${({ theme }) => theme.colors.text}; }
`;

const NFTGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
`;

const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
`;

const ActivityRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.04);
  transition: background 0.15s;

  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.colors.bgElevated}; }

  img { width: 40px; height: 40px; border-radius: 8px; object-fit: cover; }
  .info { flex: 1; .name { font-size: 14px; font-weight: 600; } .col { font-size: 12px; color: ${({ theme }) => theme.colors.textMuted}; } }
  .price { font-family: ${({ theme }) => theme.fonts.mono}; font-size: 14px; font-weight: 700; }
  .time { font-size: 12px; color: ${({ theme }) => theme.colors.textDim}; }
`;

const OfferTable = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
`;

const OfferRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr auto;
  gap: 12px;
  padding: 14px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.04);
  align-items: center;
  font-size: 14px;
  &:last-child { border-bottom: none; }
  &:first-child { background: ${({ theme }) => theme.colors.bgElevated}; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: ${({ theme }) => theme.colors.textDim}; }
`;

const myNFTs = generateNFTs('1', 12);
const listedNFTs = myNFTs.slice(0, 4);

const ConnectBanner = styled.div`
  text-align: center;
  padding: 80px 24px;
  .icon { font-size: 64px; margin-bottom: 20px; }
  h2 { font-family: ${({ theme }) => theme.fonts.display}; font-size: 28px; font-weight: 700; margin-bottom: 12px; }
  p { color: ${({ theme }) => theme.colors.textMuted}; margin-bottom: 28px; font-size: 16px; }
`;

export default function Profile() {
  const { account, connectWallet, formatAddress } = useWallet();
  const [tab, setTab] = useState('collected');

  if (!account) {
    return (
      <PageWrapper>
        <Container>
          <ConnectBanner>
            <div className="icon">👤</div>
            <h2>Connect to View Your Profile</h2>
            <p>Connect your wallet to see your NFTs, offers, and activity on ShadeMarket.</p>
            <Button $size="lg" onClick={connectWallet}>Connect Wallet</Button>
          </ConnectBanner>
        </Container>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper style={{ paddingTop: 68 }}>
      <Banner />
      <ProfileHeader>
        <AvatarWrap>
          <Avatar>👤</Avatar>
          <VerifiedBadge>✓</VerifiedBadge>
        </AvatarWrap>

        <ProfileMeta>
          <div>
            <ProfileName>Anonymous Trader</ProfileName>
            <AddressChip onClick={() => navigator.clipboard?.writeText(account)}>
              🔒 {formatAddress(account)} · Copy
            </AddressChip>
            <Bio>Privacy-first NFT collector on ShadeMarket. All trades encrypted via Zama FHE on Sepolia.</Bio>
            <SocialRow>
              <SocialBtn href="#">🐦 Twitter</SocialBtn>
              <SocialBtn href="#">🌐 Website</SocialBtn>
              <SocialBtn href={`https://sepolia.etherscan.io/address/${account}`} target="_blank">⬡ Etherscan</SocialBtn>
            </SocialRow>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Button $variant="outline" as={Link} to="/settings">⚙ Settings</Button>
            <Button as={Link} to="/list">List NFT</Button>
          </div>
        </ProfileMeta>
      </ProfileHeader>

      <Container>
        <StatsRow>
          <StatBox><div className="label">NFTs Owned</div><div className="value">12</div></StatBox>
          <StatBox><div className="label">Total Value</div><div className="value">4.2 ETH</div><div className="sub">≈ $13,440</div></StatBox>
          <StatBox><div className="label">Total Sales</div><div className="value">8.7 ETH</div></StatBox>
          <StatBox><div className="label">Offers Received</div><div className="value">3</div></StatBox>
        </StatsRow>

        <Tabs>
          {[['collected', '🖼 Collected (12)'], ['listed', '🏷 Listed (4)'], ['activity', '📈 Activity'], ['offers', '📬 Offers']].map(([id, label]) => (
            <TabBtn key={id} $active={tab === id} onClick={() => setTab(id)}>{label}</TabBtn>
          ))}
        </Tabs>

        {tab === 'collected' && (
          <NFTGrid>
            {myNFTs.map(nft => <NFTCard key={nft.id} nft={nft} collectionId="1" />)}
          </NFTGrid>
        )}

        {tab === 'listed' && (
          <NFTGrid>
            {listedNFTs.map(nft => <NFTCard key={nft.id} nft={nft} collectionId="1" />)}
          </NFTGrid>
        )}

        {tab === 'activity' && (
          <ActivityList>
            {recentActivity.concat(recentActivity).map((a, i) => (
              <ActivityRow key={i}>
                <img src={`https://picsum.photos/seed/pa${i}/80/80`} alt="" />
                <div className="info">
                  <div className="name">{a.nft}</div>
                  <div className="col">{a.collection}</div>
                </div>
                <Badge $type={a.type === 'Sale' ? 'success' : a.type === 'Mint' ? 'accent' : 'primary'}>{a.type}</Badge>
                <div className="price">{a.price}</div>
                <div className="time">{a.time}</div>
              </ActivityRow>
            ))}
          </ActivityList>
        )}

        {tab === 'offers' && (
          <OfferTable>
            <OfferRow>
              <span>Item</span>
              <span>Offer Price</span>
              <span>From</span>
              <span>Expires</span>
              <span></span>
            </OfferRow>
            {[
              { nft: 'Encrypted Phantom #0042', price: '0.55 ETH', from: '0x1a2b...', expires: '2d' },
              { nft: 'Cipher Ape #1337', price: '1.35 ETH', from: '0x9c10...', expires: '5d' },
              { nft: 'Shadow Punk #0008', price: '2.80 ETH', from: '0xf3a4...', expires: '1d' },
            ].map((o, i) => (
              <OfferRow key={i}>
                <span style={{ fontWeight: 600 }}>{o.nft}</span>
                <span style={{ fontFamily: 'Space Mono', fontWeight: 700 }}>{o.price}</span>
                <span style={{ fontFamily: 'Space Mono', color: '#06B6D4', fontSize: 13 }}>{o.from}</span>
                <span style={{ color: '#94A3B8' }}>in {o.expires}</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Button $size="sm">Accept</Button>
                  <Button $variant="outline" $size="sm">Decline</Button>
                </div>
              </OfferRow>
            ))}
          </OfferTable>
        )}
      </Container>
    </PageWrapper>
  );
}
