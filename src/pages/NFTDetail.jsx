import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { trendingCollections, generateNFTs } from '../data/mockData';
import NFTCard from '../components/NFTCard';
import { PageWrapper, Container, Button, Badge, EncryptedBadge, StatBox } from '../components/UI';
import { useWallet } from '../context/WalletContext';

const lockSpin = keyframes`
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(5deg) scale(1.05); }
  100% { transform: rotate(0deg) scale(1); }
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  padding: 40px 0;
  align-items: start;

  @media (max-width: 900px) { grid-template-columns: 1fr; }
`;

const ImageBox = styled.div`
  position: sticky;
  top: 88px;
`;

const NFTImageWrap = styled.div`
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  position: relative;
  box-shadow: 0 20px 60px rgba(124,58,237,0.15);

  img { width: 100%; display: block; }

  .fhe-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(10,14,26,0.7), transparent 50%);
    display: flex;
    align-items: flex-end;
    padding: 20px;
  }
`;

const LockBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(10,14,26,0.85);
  border: 1px solid rgba(6,182,212,0.5);
  border-radius: 100px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.accent};

  span.icon {
    font-size: 18px;
    animation: ${lockSpin} 3s ease-in-out infinite;
    display: inline-block;
  }
`;

const ActionRow = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 14px;
`;

const InfoPanel = styled.div``;

const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 20px;

  a { color: ${({ theme }) => theme.colors.accent}; transition: color 0.15s; &:hover { color: ${({ theme }) => theme.colors.text}; } }
  span { color: ${({ theme }) => theme.colors.textDim}; }
`;

const NFTTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 700;
  margin-bottom: 12px;
`;

const OwnerRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textMuted};

  .val {
    font-family: ${({ theme }) => theme.fonts.mono};
    color: ${({ theme }) => theme.colors.accent};
    font-size: 13px;
  }
`;

const PriceCard = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 24px;
  margin-bottom: 16px;
`;

const PriceLabel = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textDim};
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-bottom: 8px;
`;

const PriceValue = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 36px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 4px;

  span {
    font-size: 16px;
    color: ${({ theme }) => theme.colors.textMuted};
    font-weight: 400;
  }
`;

const BuyActions = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
  flex-wrap: wrap;
`;

const OfferModal = styled.div`
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 24px;
  margin-bottom: 16px;
  animation: fadeIn 0.2s ease;
`;

const OfferInput = styled.input`
  width: 100%;
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 12px 16px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 18px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-weight: 700;
  outline: none;
  margin: 12px 0;
  &:focus { border-color: ${({ theme }) => theme.colors.primary}; }
  &::placeholder { color: ${({ theme }) => theme.colors.textDim}; font-size: 16px; }
`;

const Accordion = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  margin-bottom: 12px;
  overflow: hidden;
`;

const AccordionHeader = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.display};
  cursor: pointer;
  background: none;
  transition: background 0.15s;

  &:hover { background: ${({ theme }) => theme.colors.bgElevated}; }
`;

const AccordionBody = styled.div`
  padding: 0 20px 20px;
  display: ${({ $open }) => $open ? 'block' : 'none'};
`;

const TraitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;

  @media (max-width: 600px) { grid-template-columns: repeat(2, 1fr); }
`;

const TraitCard = styled.div`
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid rgba(124,58,237,0.3);
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 10px 12px;
  text-align: center;

  .trait-type { font-size: 10px; color: ${({ theme }) => theme.colors.accent}; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 4px; }
  .trait-val { font-size: 13px; font-weight: 600; color: ${({ theme }) => theme.colors.text}; margin-bottom: 2px; }
  .trait-rarity { font-size: 11px; color: ${({ theme }) => theme.colors.textDim}; }
`;

const HistoryTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;

  th { color: ${({ theme }) => theme.colors.textDim}; text-align: left; padding: 8px 0; font-weight: 600; text-transform: uppercase; font-size: 11px; letter-spacing: 0.6px; border-bottom: 1px solid ${({ theme }) => theme.colors.border}; }
  td { padding: 12px 0; color: ${({ theme }) => theme.colors.textMuted}; border-bottom: 1px solid rgba(255,255,255,0.04); }

  .price { font-family: ${({ theme }) => theme.fonts.mono}; font-weight: 700; color: ${({ theme }) => theme.colors.text}; }
  .addr { font-family: ${({ theme }) => theme.fonts.mono}; color: ${({ theme }) => theme.colors.accent}; }
  .type { }
`;

const RelatedSection = styled.div`
  padding: 40px 0;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  margin-top: 20px;
`;

const fakeTraits = [
  { type: 'Background', value: 'Void Purple', rarity: '8.2%' },
  { type: 'Body', value: 'Encrypted', rarity: '3.1%' },
  { type: 'Eyes', value: 'Laser Blue', rarity: '5.4%' },
  { type: 'Mouth', value: 'Cipher Grin', rarity: '12.0%' },
  { type: 'Hat', value: 'Zero Knowledge', rarity: '1.8%' },
  { type: 'Accessory', value: 'FHE Key', rarity: '0.9%' },
];

const fakeHistory = [
  { type: 'Sale', price: '0.48 ETH', from: '0x1a2b...', to: '0x5e6f...', date: '2 days ago' },
  { type: 'Listing', price: '0.50 ETH', from: '0x1a2b...', to: '—', date: '3 days ago' },
  { type: 'Transfer', price: '—', from: '0x9c10...', to: '0x1a2b...', date: '10 days ago' },
  { type: 'Mint', price: '0.05 ETH', from: '—', to: '0x9c10...', date: '30 days ago' },
];

export default function NFTDetail() {
  const { id, nftId } = useParams();
  const collection = trendingCollections.find(c => c.id === id) || trendingCollections[0];
  const nfts = generateNFTs(collection.id, 20);
  const nft = nfts[0]; // use first as example
  const related = nfts.slice(1, 5);

  const { account, connectWallet } = useWallet();
  const [showOffer, setShowOffer] = useState(false);
  const [openAccordion, setOpenAccordion] = useState('traits');

  return (
    <PageWrapper>
      <Container>
        <Layout>
          <ImageBox>
            <NFTImageWrap>
              <img src={nft.image} alt={nft.name} />
              <div className="fhe-overlay">
                <LockBadge>
                  <span className="icon">🔒</span>
                  Encrypted via Zama FHE · Sepolia
                </LockBadge>
              </div>
            </NFTImageWrap>
            <ActionRow>
              <Button $variant="outline" $size="sm" style={{ flex: 1 }}>♡ Favorite</Button>
              <Button $variant="outline" $size="sm" style={{ flex: 1 }}>⋯ Share</Button>
              <Button $variant="outline" $size="sm" style={{ flex: 1 }}>🚩 Report</Button>
            </ActionRow>
          </ImageBox>

          <InfoPanel>
            <Breadcrumb>
              <Link to="/">Home</Link>
              <span>/</span>
              <Link to={`/collection/${collection.id}`}>{collection.name}</Link>
              <span>/</span>
              <span style={{ color: '#F1F5F9' }}>{nft.name}</span>
            </Breadcrumb>

            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              <Badge $type="accent">✓ Verified</Badge>
              <EncryptedBadge>🔒 FHE Encrypted</EncryptedBadge>
              <Badge $type={nft.rarity === 'Legendary' ? 'warning' : nft.rarity === 'Rare' ? 'primary' : 'success'}>
                ✦ {nft.rarity}
              </Badge>
            </div>

            <NFTTitle>{collection.name} {nft.name}</NFTTitle>

            <OwnerRow>
              <div>Owned by <span className="val">{nft.owner}</span></div>
              <div>Collection: <Link to={`/collection/${collection.id}`} style={{ color: '#06B6D4' }}>{collection.name}</Link></div>
            </OwnerRow>

            <PriceCard>
              <PriceLabel>Current Price</PriceLabel>
              <PriceValue>
                {nft.price} ETH <span>≈ ${(+nft.price * 3200).toFixed(2)} USD</span>
              </PriceValue>
              <div style={{ fontSize: 13, color: '#64748B', marginTop: 4 }}>
                Last sale: {nft.lastSale} ETH
              </div>

              {!showOffer ? (
                <BuyActions>
                  {account ? (
                    <>
                      <Button $size="lg" style={{ flex: 1 }}>⚡ Buy Now</Button>
                      <Button $variant="outline" $size="lg" style={{ flex: 1 }} onClick={() => setShowOffer(true)}>
                        📋 Make Offer
                      </Button>
                    </>
                  ) : (
                    <Button $size="lg" style={{ width: '100%' }} onClick={connectWallet}>
                      Connect Wallet to Buy
                    </Button>
                  )}
                </BuyActions>
              ) : (
                <OfferModal>
                  <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4, color: '#F1F5F9' }}>
                    🔒 Private Encrypted Offer
                  </div>
                  <div style={{ fontSize: 13, color: '#94A3B8', marginBottom: 12 }}>
                    Your offer amount is encrypted using Zama FHE — only the seller can decrypt it.
                  </div>
                  <OfferInput type="number" placeholder="Enter offer in ETH…" step="0.001" />
                  <div style={{ fontSize: 12, color: '#64748B', marginBottom: 16 }}>
                    Floor price: {collection.floorPrice} ETH
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <Button style={{ flex: 1 }}>Submit Encrypted Offer</Button>
                    <Button $variant="outline" onClick={() => setShowOffer(false)}>Cancel</Button>
                  </div>
                </OfferModal>
              )}
            </PriceCard>

            {/* Traits */}
            <Accordion>
              <AccordionHeader onClick={() => setOpenAccordion(openAccordion === 'traits' ? null : 'traits')}>
                <span>🎨 Traits</span>
                <span>{openAccordion === 'traits' ? '▲' : '▼'}</span>
              </AccordionHeader>
              <AccordionBody $open={openAccordion === 'traits'}>
                <TraitsGrid>
                  {fakeTraits.map(t => (
                    <TraitCard key={t.type}>
                      <div className="trait-type">{t.type}</div>
                      <div className="trait-val">{t.value}</div>
                      <div className="trait-rarity">{t.rarity} have this</div>
                    </TraitCard>
                  ))}
                </TraitsGrid>
              </AccordionBody>
            </Accordion>

            {/* Details */}
            <Accordion>
              <AccordionHeader onClick={() => setOpenAccordion(openAccordion === 'details' ? null : 'details')}>
                <span>📋 Details</span>
                <span>{openAccordion === 'details' ? '▲' : '▼'}</span>
              </AccordionHeader>
              <AccordionBody $open={openAccordion === 'details'}>
                {[
                  ['Contract Address', '0xAbC1...2345'],
                  ['Token ID', nft.name.replace('#', '')],
                  ['Token Standard', 'ERC-721'],
                  ['Chain', 'Sepolia Testnet'],
                  ['Encryption', 'Zama FHE v0.5'],
                  ['Creator Royalty', '5%'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: 14 }}>
                    <span style={{ color: '#64748B' }}>{k}</span>
                    <span style={{ color: '#06B6D4', fontFamily: 'Space Mono', fontSize: 13 }}>{v}</span>
                  </div>
                ))}
              </AccordionBody>
            </Accordion>

            {/* History */}
            <Accordion>
              <AccordionHeader onClick={() => setOpenAccordion(openAccordion === 'history' ? null : 'history')}>
                <span>📈 Price History</span>
                <span>{openAccordion === 'history' ? '▲' : '▼'}</span>
              </AccordionHeader>
              <AccordionBody $open={openAccordion === 'history'}>
                <HistoryTable>
                  <thead>
                    <tr>
                      <th>Event</th>
                      <th>Price</th>
                      <th>From</th>
                      <th>To</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fakeHistory.map((h, i) => (
                      <tr key={i}>
                        <td className="type">{h.type}</td>
                        <td className="price">{h.price}</td>
                        <td className="addr">{h.from}</td>
                        <td className="addr">{h.to}</td>
                        <td>{h.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </HistoryTable>
              </AccordionBody>
            </Accordion>
          </InfoPanel>
        </Layout>

        <RelatedSection>
          <h2 style={{ fontFamily: 'Space Grotesk', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>
            More from {collection.name}
          </h2>
          <p style={{ color: '#94A3B8', fontSize: 14, marginBottom: 20 }}>Other encrypted items in this collection</p>
          <RelatedGrid>
            {related.map(nft => (
              <NFTCard key={nft.id} nft={nft} collectionId={collection.id} />
            ))}
          </RelatedGrid>
        </RelatedSection>
      </Container>
    </PageWrapper>
  );
}
