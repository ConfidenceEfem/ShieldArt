import { useState } from 'react';
import styled from 'styled-components';
import { PageWrapper, Container, Button, FormGroup, Input, Select, EncryptedBadge } from '../components/UI';
import { useWallet } from '../context/WalletContext';
import { trendingCollections, generateNFTs } from '../data/mockData';

const PageHeader = styled.div`
  padding: 48px 0 36px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 40px;
  h1 { font-family: ${({ theme }) => theme.fonts.display}; font-size: clamp(28px, 4vw, 44px); font-weight: 700; margin-bottom: 10px; }
  p { color: ${({ theme }) => theme.colors.textMuted}; font-size: 16px; }
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 40px;
  align-items: start;
  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

const FormCard = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  padding: 32px;
`;

const SectionLabel = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 18px; font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const NFTPickerGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
  margin-bottom: 24px;
  max-height: 320px;
  overflow-y: auto;
  padding-right: 4px;
`;

const NFTPick = styled.div`
  border: 2px solid ${({ $selected, theme }) => $selected ? theme.colors.primary : theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  cursor: pointer;
  transition: all 0.15s;
  background: ${({ $selected, theme }) => $selected ? theme.colors.primaryGlow : 'transparent'};
  position: relative;

  &:hover { border-color: ${({ theme }) => theme.colors.primary}; }

  img { width: 100%; aspect-ratio: 1; object-fit: cover; display: block; }

  .name { font-size: 11px; padding: 4px 6px; color: ${({ theme }) => theme.colors.textMuted}; text-align: center; font-family: 'Space Mono', monospace; }

  .check {
    position: absolute; top: 6px; right: 6px;
    background: ${({ theme }) => theme.colors.primary};
    border-radius: 50%; width: 20px; height: 20px;
    display: ${({ $selected }) => $selected ? 'flex' : 'none'};
    align-items: center; justify-content: center;
    font-size: 11px; color: white;
  }
`;

const ListingTypeTab = styled.div`
  display: flex;
  gap: 0;
  margin-bottom: 24px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
`;

const ListingTab = styled.button`
  flex: 1;
  padding: 12px;
  font-size: 14px;
  font-weight: 600;
  font-family: ${({ theme }) => theme.fonts.display};
  cursor: pointer;
  transition: all 0.15s;
  background: ${({ $active, theme }) => $active ? theme.colors.primary : 'transparent'};
  color: ${({ $active, theme }) => $active ? 'white' : theme.colors.textMuted};
  border-right: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child { border-right: none; }
  &:hover { background: ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.bgElevated}; }
`;

const DurationBtns = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const DurationBtn = styled.button`
  padding: 8px 16px;
  border-radius: ${({ theme }) => theme.radii.full};
  border: 1px solid ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.border};
  background: ${({ $active, theme }) => $active ? theme.colors.primaryGlow : 'transparent'};
  color: ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.textMuted};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
  &:hover { border-color: ${({ theme }) => theme.colors.primary}; color: ${({ theme }) => theme.colors.primary}; }
`;

const FeeBreakdown = styled.div`
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 16px 20px;
  margin-bottom: 24px;
`;

const FeeRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
  border-bottom: 1px solid rgba(255,255,255,0.04);
  &:last-child { border-bottom: none; font-weight: 700; color: ${({ theme }) => theme.colors.text}; font-family: ${({ theme }) => theme.fonts.mono}; }
  .label { color: ${({ theme }) => theme.colors.textMuted}; }
  .val { color: ${({ theme }) => theme.colors.textMuted}; font-family: ${({ theme }) => theme.fonts.mono}; }
`;

const PreviewPanel = styled.div`
  position: sticky;
  top: 88px;
`;

const SelectedNFTCard = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  margin-bottom: 16px;
`;

const SelectedImg = styled.div`
  aspect-ratio: 1;
  overflow: hidden;
  position: relative;
  img { width: 100%; height: 100%; object-fit: cover; }
  .no-sel { display: flex; align-items: center; justify-content: center; height: 100%; font-size: 48px; background: ${({ theme }) => theme.colors.bgElevated}; color: ${({ theme }) => theme.colors.textDim}; }
`;

const SelectedInfo = styled.div`
  padding: 20px;
`;

const InfoBox = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 16px 20px;
`;

const ConnectPrompt = styled.div`
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 40px 32px;
  text-align: center;
  margin-bottom: 32px;
  .icon { font-size: 48px; margin-bottom: 16px; }
  h3 { font-family: ${({ theme }) => theme.fonts.display}; font-size: 20px; font-weight: 700; margin-bottom: 8px; }
  p { color: ${({ theme }) => theme.colors.textMuted}; font-size: 14px; margin-bottom: 24px; }
`;

const myNFTs = generateNFTs('1', 12);

export default function ListNFT() {
  const { account, connectWallet } = useWallet();
  const [selectedNFT, setSelectedNFT] = useState(null);
  const [listingType, setListingType] = useState('fixed');
  const [price, setPrice] = useState('');
  const [duration, setDuration] = useState('7');

  const floorPrice = 0.48;
  const platformFee = price ? (+price * 0.025).toFixed(4) : '—';
  const royalty = price ? (+price * 0.05).toFixed(4) : '—';
  const youReceive = price ? (+price * 0.925).toFixed(4) : '—';

  return (
    <PageWrapper>
      <Container>
        <PageHeader>
          <h1>📋 List Your NFT</h1>
          <p>List your encrypted NFT for sale. Bids and offers remain private using Zama FHE.</p>
        </PageHeader>

        {!account && (
          <ConnectPrompt>
            <div className="icon">🔐</div>
            <h3>Connect Your Wallet</h3>
            <p>Connect your wallet to see your NFTs and list them for sale on ShadeMarket.</p>
            <Button $size="lg" onClick={connectWallet}>Connect Wallet</Button>
          </ConnectPrompt>
        )}

        <Layout>
          <div>
            <FormCard>
              <SectionLabel>1. Select NFT to List</SectionLabel>
              <NFTPickerGrid>
                {myNFTs.map(nft => (
                  <NFTPick key={nft.id} $selected={selectedNFT?.id === nft.id} onClick={() => setSelectedNFT(nft)}>
                    <img src={nft.image} alt={nft.name} />
                    <div className="name">{nft.name}</div>
                    <div className="check">✓</div>
                  </NFTPick>
                ))}
              </NFTPickerGrid>

              <SectionLabel>2. Listing Type</SectionLabel>
              <ListingTypeTab>
                <ListingTab $active={listingType === 'fixed'} onClick={() => setListingType('fixed')}>🏷 Fixed Price</ListingTab>
                <ListingTab $active={listingType === 'auction'} onClick={() => setListingType('auction')}>🔨 Auction</ListingTab>
                <ListingTab $active={listingType === 'offer'} onClick={() => setListingType('offer')}>📬 Offers Only</ListingTab>
              </ListingTypeTab>

              {listingType === 'fixed' && (
                <FormGroup>
                  <label>Price (ETH) *</label>
                  <Input type="number" placeholder="0.00" step="0.001" value={price}
                    onChange={e => setPrice(e.target.value)} />
                  <div className="hint">
                    Floor price: {floorPrice} ETH
                    {price && +price < floorPrice && <span style={{ color: '#F59E0B', marginLeft: 8 }}>⚠ Below floor price</span>}
                  </div>
                </FormGroup>
              )}

              {listingType === 'auction' && (
                <>
                  <FormGroup>
                    <label>Starting Price (ETH)</label>
                    <Input type="number" placeholder="0.00" step="0.001" value={price}
                      onChange={e => setPrice(e.target.value)} />
                  </FormGroup>
                  <FormGroup>
                    <label>Reserve Price (ETH)</label>
                    <Input type="number" placeholder="0.00" step="0.001" />
                    <div className="hint">Minimum price to complete the auction. Encrypted using Zama FHE.</div>
                  </FormGroup>
                </>
              )}

              {listingType === 'offer' && (
                <div style={{ padding: 16, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 12, marginBottom: 24, fontSize: 14, color: '#94A3B8' }}>
                  🔒 Offers will be encrypted using Zama FHE. You'll receive and decrypt offers privately, and only the accepted offer amount will be revealed on-chain upon settlement.
                </div>
              )}

              <FormGroup>
                <label>Listing Duration</label>
                <DurationBtns>
                  {[['1', '1 Day'], ['3', '3 Days'], ['7', '7 Days'], ['14', '14 Days'], ['30', '30 Days']].map(([v, l]) => (
                    <DurationBtn key={v} $active={duration === v} onClick={() => setDuration(v)}>{l}</DurationBtn>
                  ))}
                </DurationBtns>
              </FormGroup>

              <FormGroup>
                <label>Privacy Level</label>
                <Select>
                  <option>🔒 Fully Encrypted (Zama FHE)</option>
                  <option>🔐 Partially Encrypted</option>
                  <option>🌐 Public Listing</option>
                </Select>
              </FormGroup>

              <SectionLabel style={{ marginTop: 24 }}>3. Fee Breakdown</SectionLabel>
              <FeeBreakdown>
                <FeeRow><span className="label">Listing Price</span><span className="val">{price || '0.000'} ETH</span></FeeRow>
                <FeeRow><span className="label">Platform Fee (2.5%)</span><span className="val">- {platformFee} ETH</span></FeeRow>
                <FeeRow><span className="label">Creator Royalty (5%)</span><span className="val">- {royalty} ETH</span></FeeRow>
                <FeeRow><span className="label">You Receive</span><span className="val">{youReceive} ETH</span></FeeRow>
              </FeeBreakdown>

              <Button
                style={{ width: '100%' }}
                $size="lg"
                disabled={!account || !selectedNFT || (!price && listingType !== 'offer')}
              >
                {!account ? 'Connect Wallet First'
                  : !selectedNFT ? 'Select an NFT'
                  : `List ${selectedNFT?.name || 'NFT'} for Sale`}
              </Button>
            </FormCard>
          </div>

          <PreviewPanel>
            <SelectedNFTCard>
              <SelectedImg>
                {selectedNFT ? (
                  <img src={selectedNFT.image} alt={selectedNFT.name} />
                ) : (
                  <div className="no-sel">🖼</div>
                )}
              </SelectedImg>
              <SelectedInfo>
                {selectedNFT ? (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                      <div>
                        <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 18 }}>{selectedNFT.name}</div>
                        <div style={{ fontSize: 13, color: '#64748B', marginTop: 2 }}>Encrypted Phantoms</div>
                      </div>
                      <EncryptedBadge style={{ fontSize: 10 }}>🔒 FHE</EncryptedBadge>
                    </div>
                    {price && (
                      <div style={{ fontFamily: 'Space Mono', fontSize: 22, fontWeight: 700, marginTop: 12 }}>
                        {price} ETH
                      </div>
                    )}
                  </>
                ) : (
                  <div style={{ textAlign: 'center', color: '#64748B', fontSize: 14, padding: '8px 0' }}>
                    Select an NFT to preview your listing
                  </div>
                )}
              </SelectedInfo>
            </SelectedNFTCard>

            <InfoBox>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: '#F1F5F9' }}>
                🔒 How Private Listing Works
              </div>
              {[
                'Your listing price is stored encrypted on Sepolia',
                'Buyers place encrypted bids via Zama FHE',
                'Offers are decrypted only upon settlement',
                'No one can see competing bids or your reserve',
              ].map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, fontSize: 13, color: '#94A3B8', marginBottom: 8 }}>
                  <span style={{ color: '#10B981', flexShrink: 0 }}>✓</span> {t}
                </div>
              ))}
            </InfoBox>
          </PreviewPanel>
        </Layout>
      </Container>
    </PageWrapper>
  );
}
