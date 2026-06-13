import { useState } from 'react';
import styled from 'styled-components';
import { drops } from '../data/mockData';
import { PageWrapper, Container, Button, Badge } from '../components/UI';
import { useWallet } from '../context/WalletContext';

const PageHeader = styled.div`
  padding: 48px 0 36px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 40px;
  h1 { font-family: ${({ theme }) => theme.fonts.display}; font-size: clamp(28px, 4vw, 44px); font-weight: 700; margin-bottom: 10px; }
  p { color: ${({ theme }) => theme.colors.textMuted}; font-size: 16px; }
`;

const Tabs = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 32px;
  background: ${({ theme }) => theme.colors.bgCard};
  border-radius: ${({ theme }) => theme.radii.full};
  padding: 4px;
  display: inline-flex;
`;

const Tab = styled.button`
  padding: 9px 22px;
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 14px; font-weight: 600;
  font-family: ${({ theme }) => theme.fonts.display};
  cursor: pointer;
  transition: all 0.15s;
  color: ${({ $active, theme }) => $active ? 'white' : theme.colors.textMuted};
  background: ${({ $active, theme }) => $active ? theme.colors.primary : 'transparent'};
  box-shadow: ${({ $active }) => $active ? '0 0 20px rgba(124,58,237,0.4)' : 'none'};
`;

const DropHero = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  margin-bottom: 32px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 380px;

  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const DropHeroImg = styled.div`
  overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; min-height: 280px; }
`;

const DropHeroInfo = styled.div`
  padding: 40px 36px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  h2 { font-family: ${({ theme }) => theme.fonts.display}; font-size: 32px; font-weight: 700; margin-bottom: 12px; }
  p { color: ${({ theme }) => theme.colors.textMuted}; font-size: 15px; line-height: 1.7; margin-bottom: 24px; }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 6px;
  background: ${({ theme }) => theme.colors.bgElevated};
  border-radius: 3px;
  margin: 16px 0 8px;
  overflow: hidden;

  .fill {
    height: 100%;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
    border-radius: 3px;
    transition: width 0.5s ease;
  }
`;

const MintStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
`;

const MintStat = styled.div`
  .label { font-size: 11px; color: ${({ theme }) => theme.colors.textDim}; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 4px; }
  .val { font-family: ${({ theme }) => theme.fonts.display}; font-size: 18px; font-weight: 700; }
`;

const DropGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
`;

const DropCard = styled.div`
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

const DropCardImg = styled.div`
  aspect-ratio: 16/9;
  overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
  &:hover img { transform: scale(1.05); }
`;

const DropCardInfo = styled.div`
  padding: 20px 22px;
`;

const DropName = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 18px; font-weight: 700;
  margin-bottom: 6px;
`;

const DropDesc = styled.div`
  font-size: 13px; color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 16px; line-height: 1.6;
`;

const DropMeta = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 16px;

  .item { .l { font-size: 11px; color: ${({ theme }) => theme.colors.textDim}; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 2px; } .v { font-family: ${({ theme }) => theme.fonts.mono}; font-size: 14px; font-weight: 700; } }
`;

const MintInput = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;

  input {
    width: 70px;
    background: ${({ theme }) => theme.colors.bgElevated};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radii.md};
    padding: 10px 12px;
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 16px;
    text-align: center;
    outline: none;
    &:focus { border-color: ${({ theme }) => theme.colors.primary}; }
  }
`;

const CounterBtn = styled.button`
  width: 32px; height: 32px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  font-size: 18px;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.15s;
  &:hover { background: ${({ theme }) => theme.colors.primary}; border-color: ${({ theme }) => theme.colors.primary}; }
`;

function DropMintCard({ drop }) {
  const { account, connectWallet } = useWallet();
  const [qty, setQty] = useState(1);
  const pct = (drop.minted / drop.total) * 100;

  return (
    <DropCard>
      <DropCardImg><img src={drop.image} alt={drop.name} /></DropCardImg>
      <DropCardInfo>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <DropName>{drop.name}</DropName>
          <Badge $type={drop.status === 'Live' ? 'success' : 'primary'}>
            {drop.status === 'Live' ? '🟢' : '⏳'} {drop.status}
          </Badge>
        </div>
        <DropDesc>{drop.description}</DropDesc>
        <DropMeta>
          <div className="item"><div className="l">Mint Price</div><div className="v">{drop.price}</div></div>
          <div className="item"><div className="l">Supply</div><div className="v">{drop.total.toLocaleString()}</div></div>
          <div className="item"><div className="l">Minted</div><div className="v">{drop.minted.toLocaleString()}</div></div>
          <div className="item">
            <div className="l">{drop.status === 'Live' ? 'Ends In' : 'Starts In'}</div>
            <div className="v" style={{ color: drop.status === 'Live' ? '#10B981' : '#7C3AED' }}>
              {drop.status === 'Live' ? drop.endsIn : drop.startsIn}
            </div>
          </div>
        </DropMeta>

        {drop.status === 'Live' && (
          <>
            <ProgressBar><div className="fill" style={{ width: `${pct}%` }} /></ProgressBar>
            <div style={{ fontSize: 12, color: '#64748B', marginBottom: 16 }}>
              {pct.toFixed(1)}% minted · {(drop.total - drop.minted).toLocaleString()} remaining
            </div>
            {account ? (
              <MintInput>
                <CounterBtn onClick={() => setQty(q => Math.max(1, q - 1))}>−</CounterBtn>
                <input value={qty} onChange={e => setQty(Math.max(1, Math.min(10, +e.target.value || 1)))} />
                <CounterBtn onClick={() => setQty(q => Math.min(10, q + 1))}>+</CounterBtn>
                <Button style={{ flex: 1 }}>
                  Mint {qty} · {(+drop.price.split(' ')[0] * qty).toFixed(3)} ETH
                </Button>
              </MintInput>
            ) : (
              <Button style={{ width: '100%' }} onClick={connectWallet}>Connect to Mint</Button>
            )}
          </>
        )}

        {drop.status === 'Upcoming' && (
          <Button $variant="outline" style={{ width: '100%' }}>🔔 Notify Me</Button>
        )}
      </DropCardInfo>
    </DropCard>
  );
}

const moreDrops = [
  { id: 'd4', name: 'Void Walkers', image: 'https://picsum.photos/seed/drop4/600/400', status: 'Upcoming', price: '0.06 ETH', minted: 0, total: 2222, startsIn: '8d 3h', description: 'Silent walkers from the encrypted void.' },
  { id: 'd5', name: 'Shadow Beasts', image: 'https://picsum.photos/seed/drop5/600/400', status: 'Upcoming', price: '0.15 ETH', minted: 0, total: 888, startsIn: '12d 6h', description: 'Ultra-rare encrypted beast collection.' },
];

export default function Drops() {
  const [tab, setTab] = useState('live');
  const liveDrops = [...drops].filter(d => d.status === 'Live');
  const upcomingDrops = [...drops, ...moreDrops].filter(d => d.status === 'Upcoming');
  const displayDrops = tab === 'live' ? liveDrops : upcomingDrops;
  const featuredDrop = drops[0];

  return (
    <PageWrapper>
      <Container>
        <PageHeader>
          <h1>💎 Encrypted Drops</h1>
          <p>Mint encrypted NFTs — traits hidden using Zama FHE until you decrypt them</p>
        </PageHeader>

        {/* Featured drop */}
        <DropHero>
          <DropHeroImg><img src={featuredDrop.image} alt={featuredDrop.name} /></DropHeroImg>
          <DropHeroInfo>
            <Badge $type="success" style={{ marginBottom: 12, display: 'inline-flex' }}>🟢 Live Now</Badge>
            <h2>{featuredDrop.name}</h2>
            <p>{featuredDrop.description} Traits are fully encrypted until the reveal — powered by Zama Fully Homomorphic Encryption.</p>
            <MintStats>
              <MintStat><div className="label">Price</div><div className="val">{featuredDrop.price}</div></MintStat>
              <MintStat><div className="label">Minted</div><div className="val">{featuredDrop.minted.toLocaleString()}</div></MintStat>
              <MintStat><div className="label">Supply</div><div className="val">{featuredDrop.total.toLocaleString()}</div></MintStat>
            </MintStats>
            <ProgressBar>
              <div className="fill" style={{ width: `${(featuredDrop.minted / featuredDrop.total) * 100}%` }} />
            </ProgressBar>
            <div style={{ fontSize: 13, color: '#64748B', marginBottom: 20 }}>
              {((featuredDrop.minted / featuredDrop.total) * 100).toFixed(1)}% minted — ends in {featuredDrop.endsIn}
            </div>
            <Button $size="lg">Mint Now</Button>
          </DropHeroInfo>
        </DropHero>

        <Tabs>
          <Tab $active={tab === 'live'} onClick={() => setTab('live')}>🟢 Live ({liveDrops.length})</Tab>
          <Tab $active={tab === 'upcoming'} onClick={() => setTab('upcoming')}>⏳ Upcoming ({upcomingDrops.length})</Tab>
          <Tab $active={tab === 'ended'} onClick={() => setTab('ended')}>✓ Ended</Tab>
        </Tabs>

        <DropGrid>
          {displayDrops.map(d => <DropMintCard key={d.id} drop={d} />)}
          {tab === 'ended' && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px 0', color: '#64748B', fontSize: 15 }}>
              No ended drops yet. Check back later.
            </div>
          )}
        </DropGrid>
      </Container>
    </PageWrapper>
  );
}
