import { useState } from 'react';
import styled from 'styled-components';
import { recentActivity, trendingCollections } from '../data/mockData';
import { PageWrapper, Container, Badge } from '../components/UI';

const PageHeader = styled.div`
  padding: 48px 0 36px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 40px;
  h1 { font-family: ${({ theme }) => theme.fonts.display}; font-size: clamp(28px, 4vw, 44px); font-weight: 700; margin-bottom: 10px; }
  p { color: ${({ theme }) => theme.colors.textMuted}; font-size: 16px; }
`;

const FilterBar = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 28px;
  flex-wrap: wrap;
`;

const FilterPill = styled.button`
  padding: 8px 16px;
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.border};
  background: ${({ $active, theme }) => $active ? theme.colors.primaryGlow : 'transparent'};
  color: ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.textMuted};
  transition: all 0.15s;
  &:hover { border-color: ${({ theme }) => theme.colors.primary}; color: ${({ theme }) => theme.colors.primary}; }
`;

const Table = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
`;

const TableHead = styled.div`
  display: grid;
  grid-template-columns: 100px 2fr 1.5fr 1fr 1fr 1fr 120px;
  padding: 14px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.bgElevated};
  gap: 12px;

  span {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: ${({ theme }) => theme.colors.textDim};
  }

  @media (max-width: 900px) { grid-template-columns: 100px 2fr 1fr 1fr; }
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 100px 2fr 1.5fr 1fr 1fr 1fr 120px;
  padding: 16px 24px;
  gap: 12px;
  border-bottom: 1px solid rgba(255,255,255,0.04);
  align-items: center;
  transition: background 0.15s;

  &:last-child { border-bottom: none; }
  &:hover { background: ${({ theme }) => theme.colors.bgElevated}; }

  @media (max-width: 900px) { grid-template-columns: 100px 2fr 1fr 1fr; }
`;

const NFTCell = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    width: 44px; height: 44px;
    border-radius: 8px; object-fit: cover;
    border: 1px solid ${({ theme }) => theme.colors.border};
  }

  .name { font-size: 14px; font-weight: 600; color: ${({ theme }) => theme.colors.text}; }
  .col { font-size: 12px; color: ${({ theme }) => theme.colors.textMuted}; margin-top: 2px; }
`;

const PriceCell = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

const AddrCell = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.accent};
`;

const TimeCell = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textDim};
`;

const typeConfig = {
  Sale: { color: 'success', icon: '💚' },
  Listing: { color: 'primary', icon: '🏷' },
  Offer: { color: 'warning', icon: '📬' },
  Mint: { color: 'accent', icon: '✨' },
  Transfer: { color: 'primary', icon: '↗' },
};

// Generate more mock rows
const bigActivity = Array.from({ length: 40 }, (_, i) => {
  const base = recentActivity[i % recentActivity.length];
  const col = trendingCollections[i % trendingCollections.length];
  return {
    ...base,
    id: i,
    image: `https://picsum.photos/seed/act${i}/80/80`,
    collection: col.name,
    time: `${i + 1}m ago`,
  };
});

export default function Activity() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? bigActivity : bigActivity.filter(a => a.type.toLowerCase() === filter);

  return (
    <PageWrapper>
      <Container>
        <PageHeader>
          <h1>📈 Global Activity</h1>
          <p>Live feed of all encrypted trades, listings, and mints on ShadeMarket</p>
        </PageHeader>

        <FilterBar>
          {['all', 'sale', 'listing', 'offer', 'mint', 'transfer'].map(f => (
            <FilterPill key={f} $active={filter === f} onClick={() => setFilter(f)}>
              {f === 'all' ? '⚡ All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </FilterPill>
          ))}
        </FilterBar>

        <Table>
          <TableHead>
            <span>Event</span>
            <span>Item</span>
            <span>Collection</span>
            <span>Price</span>
            <span>From</span>
            <span>To</span>
            <span>Time</span>
          </TableHead>

          {filtered.map((row, i) => {
            const cfg = typeConfig[row.type] || { color: 'primary', icon: '•' };
            return (
              <TableRow key={i}>
                <Badge $type={cfg.color}>{cfg.icon} {row.type}</Badge>
                <NFTCell>
                  <img src={row.image} alt="" />
                  <div>
                    <div className="name">{row.nft}</div>
                    <div className="col">{row.collection}</div>
                  </div>
                </NFTCell>
                <AddrCell style={{ color: '#94A3B8', fontSize: 13 }}>{row.collection}</AddrCell>
                <PriceCell>{row.price}</PriceCell>
                <AddrCell>{row.from}</AddrCell>
                <AddrCell>{row.to}</AddrCell>
                <TimeCell>{row.time}</TimeCell>
              </TableRow>
            );
          })}
        </Table>
      </Container>
    </PageWrapper>
  );
}
