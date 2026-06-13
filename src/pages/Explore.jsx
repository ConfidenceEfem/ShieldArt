import { useState, useMemo } from 'react';
import styled from 'styled-components';
import { trendingCollections, generateNFTs } from '../data/mockData';
import NFTCard from '../components/NFTCard';
import CollectionCard from '../components/CollectionCard';
import { PageWrapper, Container, SectionTitle, Button, Tag, Input } from '../components/UI';

const ExploreHeader = styled.div`
  padding: 40px 0 32px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 32px;

  h1 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: clamp(28px, 4vw, 44px);
    font-weight: 700;
    margin-bottom: 10px;
  }

  p { color: ${({ theme }) => theme.colors.textMuted}; font-size: 16px; }
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 28px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Sidebar = styled.aside`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 20px;
  position: sticky;
  top: 88px;
`;

const FilterSection = styled.div`
  margin-bottom: 28px;

  .title {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: ${({ theme }) => theme.colors.textDim};
    margin-bottom: 12px;
  }
`;

const FilterOption = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: ${({ theme }) => theme.radii.sm};
  cursor: pointer;
  transition: background 0.15s;
  font-size: 14px;
  color: ${({ $active, theme }) => $active ? theme.colors.text : theme.colors.textMuted};
  background: ${({ $active, theme }) => $active ? theme.colors.bgElevated : 'transparent'};
  font-weight: ${({ $active }) => $active ? 600 : 400};

  &:hover { background: ${({ theme }) => theme.colors.bgElevated}; color: ${({ theme }) => theme.colors.text}; }

  .dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: ${({ $color }) => $color || '#7C3AED'};
    flex-shrink: 0;
  }
`;

const RangeRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
`;

const SmallInput = styled.input`
  width: 100%;
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: 8px 10px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 13px;
  outline: none;
  &::placeholder { color: ${({ theme }) => theme.colors.textDim}; }
  &:focus { border-color: ${({ theme }) => theme.colors.primary}; }
`;

const Main = styled.div``;

const Tabs = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 24px;
  background: ${({ theme }) => theme.colors.bgCard};
  border-radius: ${({ theme }) => theme.radii.full};
  padding: 4px;
  display: inline-flex;
`;

const TabBtn = styled.button`
  padding: 8px 20px;
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 14px;
  font-weight: 600;
  font-family: ${({ theme }) => theme.fonts.display};
  cursor: pointer;
  transition: all 0.15s;
  color: ${({ $active, theme }) => $active ? theme.colors.text : theme.colors.textMuted};
  background: ${({ $active, theme }) => $active ? theme.colors.primary : 'transparent'};
  box-shadow: ${({ $active }) => $active ? '0 0 20px rgba(124,58,237,0.4)' : 'none'};
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  gap: 16px;
  flex-wrap: wrap;
`;

const SortSelect = styled.select`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.full};
  padding: 8px 16px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 13px;
  cursor: pointer;
  outline: none;
  &:focus { border-color: ${({ theme }) => theme.colors.primary}; }
  option { background: ${({ theme }) => theme.colors.bgCard}; }
`;

const ResultCount = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const NFTGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
`;

const CollectionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const rarityColors = {
  Common: '#94A3B8', Uncommon: '#34D399', Rare: '#60A5FA', Epic: '#A78BFA', Legendary: '#FBBF24'
};

const allNFTs = trendingCollections.flatMap(c => generateNFTs(c.id, 8));

export default function Explore() {
  const [tab, setTab] = useState('nfts');
  const [sort, setSort] = useState('price_asc');
  const [selectedRarity, setSelectedRarity] = useState(null);
  const [listed, setListed] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    let res = [...allNFTs];
    if (listed) res = res.filter(n => n.listed);
    if (selectedRarity) res = res.filter(n => n.rarity === selectedRarity);
    if (search) res = res.filter(n => n.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === 'price_asc') res.sort((a, b) => +a.price - +b.price);
    if (sort === 'price_desc') res.sort((a, b) => +b.price - +a.price);
    return res;
  }, [sort, selectedRarity, listed, search]);

  return (
    <PageWrapper>
      <Container>
        <ExploreHeader>
          <h1>🔍 Explore ShadeMarket</h1>
          <p>Discover encrypted NFTs and private collections on Sepolia</p>
        </ExploreHeader>

        <Layout>
          <Sidebar>
            <FilterSection>
              <div className="title">Status</div>
              <FilterOption $active={!listed} onClick={() => setListed(false)}>All Items</FilterOption>
              <FilterOption $active={listed} onClick={() => setListed(true)}>🔖 Listed Only</FilterOption>
            </FilterSection>

            <FilterSection>
              <div className="title">Price Range (ETH)</div>
              <RangeRow>
                <SmallInput placeholder="Min" type="number" step="0.01" />
                <SmallInput placeholder="Max" type="number" step="0.01" />
              </RangeRow>
            </FilterSection>

            <FilterSection>
              <div className="title">Rarity</div>
              {Object.entries(rarityColors).map(([r, color]) => (
                <FilterOption
                  key={r}
                  $active={selectedRarity === r}
                  $color={color}
                  onClick={() => setSelectedRarity(selectedRarity === r ? null : r)}
                >
                  <span className="dot" />
                  {r}
                </FilterOption>
              ))}
            </FilterSection>

            <FilterSection>
              <div className="title">Collection</div>
              {trendingCollections.slice(0, 5).map(c => (
                <FilterOption key={c.id}>
                  <img src={c.image} alt="" style={{ width: 20, height: 20, borderRadius: 4, objectFit: 'cover' }} />
                  {c.name}
                </FilterOption>
              ))}
            </FilterSection>

            <FilterSection>
              <div className="title">Privacy</div>
              <FilterOption $active><span>🔒</span> FHE Encrypted</FilterOption>
            </FilterSection>

            <Button $variant="outline" style={{ width: '100%' }} $size="sm"
              onClick={() => { setSelectedRarity(null); setListed(false); }}>
              Clear Filters
            </Button>
          </Sidebar>

          <Main>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
              <Tabs>
                <TabBtn $active={tab === 'nfts'} onClick={() => setTab('nfts')}>NFTs</TabBtn>
                <TabBtn $active={tab === 'collections'} onClick={() => setTab('collections')}>Collections</TabBtn>
              </Tabs>
              <div style={{ flex: 1, minWidth: 200 }}>
                <Input
                  placeholder="Search by name..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={{ padding: '8px 16px', fontSize: 14 }}
                />
              </div>
            </div>

            <TopBar>
              <ResultCount>
                {tab === 'nfts' ? `${filtered.length} items` : `${trendingCollections.length} collections`}
              </ResultCount>
              <SortSelect value={sort} onChange={e => setSort(e.target.value)}>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="recent">Recently Listed</option>
                <option value="rarity">Rarity</option>
              </SortSelect>
            </TopBar>

            {tab === 'nfts' ? (
              <NFTGrid>
                {filtered.map(nft => (
                  <NFTCard key={nft.id} nft={nft} collectionId={nft.collectionId} />
                ))}
              </NFTGrid>
            ) : (
              <CollectionList>
                {trendingCollections.map((c, i) => (
                  <CollectionCard key={c.id} collection={c} rank={i + 1} />
                ))}
              </CollectionList>
            )}
          </Main>
        </Layout>
      </Container>
    </PageWrapper>
  );
}
