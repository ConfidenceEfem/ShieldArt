import { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { PageWrapper, Container, Button, FormGroup, Input, Textarea, Select, EncryptedBadge, Badge } from '../components/UI';
import { useWallet } from '../context/WalletContext';

const PageHeader = styled.div`
  padding: 48px 0 36px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 40px;

  h1 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: clamp(28px, 4vw, 44px);
    font-weight: 700;
    margin-bottom: 10px;
  }
  p { color: ${({ theme }) => theme.colors.textMuted}; font-size: 16px; }
`;

const Steps = styled.div`
  display: flex;
  gap: 0;
  margin-bottom: 40px;
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const Step = styled.div`
  flex: 1;
  padding: 16px 20px;
  background: ${({ $active, $done, theme }) =>
    $done ? 'rgba(16,185,129,0.1)' : $active ? theme.colors.bgElevated : theme.colors.bgCard};
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  gap: 12px;
  transition: background 0.2s;

  &:last-child { border-right: none; }

  .num {
    width: 28px; height: 28px;
    border-radius: 50%;
    background: ${({ $active, $done, theme }) =>
      $done ? theme.colors.success : $active ? theme.colors.primary : theme.colors.bgElevated};
    color: white;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 700;
    flex-shrink: 0;
  }

  .label {
    font-size: 13px;
    font-weight: ${({ $active }) => $active ? 600 : 400};
    color: ${({ $active, $done, theme }) =>
      $done ? theme.colors.success : $active ? theme.colors.text : theme.colors.textDim};
  }
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr 360px;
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
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  gap: 10px;
`;

const UploadZone = styled.div`
  border: 2px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 40px 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  background: ${({ theme }) => theme.colors.bgElevated};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.primaryGlow};
  }

  .icon { font-size: 40px; margin-bottom: 12px; }
  .title { font-weight: 600; font-size: 15px; color: ${({ theme }) => theme.colors.text}; margin-bottom: 6px; }
  .sub { font-size: 13px; color: ${({ theme }) => theme.colors.textDim}; }
`;

const TraitsBuilder = styled.div`
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 16px;
`;

const TraitRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 10px;
  margin-bottom: 10px;
  align-items: center;
`;

const DeleteBtn = styled.button`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 18px;
  line-height: 1;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background 0.15s;
  &:hover { background: rgba(239,68,68,0.1); }
`;

const PreviewCard = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  position: sticky;
  top: 88px;
`;

const PreviewHeader = styled.div`
  padding: 16px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.8px;
`;

const PreviewImg = styled.div`
  aspect-ratio: 1;
  background: ${({ theme }) => theme.colors.bgElevated};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  color: ${({ theme }) => theme.colors.textDim};
  position: relative;
`;

const PreviewInfo = styled.div`
  padding: 20px;
`;

const PrivacyOption = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px;
  background: ${({ $active, theme }) => $active ? theme.colors.primaryGlow : theme.colors.bgElevated};
  border: 1px solid ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  cursor: pointer;
  transition: all 0.15s;
  margin-bottom: 10px;

  &:hover { border-color: ${({ theme }) => theme.colors.primary}; }

  .radio {
    width: 18px; height: 18px;
    border-radius: 50%;
    border: 2px solid ${({ $active, theme }) => $active ? theme.colors.primary : theme.colors.border};
    background: ${({ $active, theme }) => $active ? theme.colors.primary : 'transparent'};
    flex-shrink: 0;
    margin-top: 2px;
    display: flex; align-items: center; justify-content: center;
    &::after { content: ''; width: 6px; height: 6px; border-radius: 50%; background: white; display: ${({ $active }) => $active ? 'block' : 'none'}; }
  }

  .text { .name { font-weight: 600; font-size: 14px; color: ${({ theme }) => theme.colors.text}; margin-bottom: 4px; } .desc { font-size: 12px; color: ${({ theme }) => theme.colors.textMuted}; line-height: 1.5; } }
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

const SmallInput = styled.input`
  width: 100%;
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: 8px 12px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 13px;
  outline: none;
  &:focus { border-color: ${({ theme }) => theme.colors.primary}; }
  &::placeholder { color: ${({ theme }) => theme.colors.textDim}; }
`;

export default function Launch() {
  const { account, connectWallet } = useWallet();
  const [step, setStep] = useState(1);
  const [privacy, setPrivacy] = useState('fhe');
  const [traits, setTraits] = useState([{ type: 'Background', value: 'Void' }]);
  const [formData, setFormData] = useState({ name: '', symbol: '', description: '', royalty: '5', supply: '1000' });

  const addTrait = () => setTraits(t => [...t, { type: '', value: '' }]);
  const removeTrait = (i) => setTraits(t => t.filter((_, idx) => idx !== i));
  const updateTrait = (i, field, val) => setTraits(t => t.map((tr, idx) => idx === i ? { ...tr, [field]: val } : tr));

  const stepLabels = ['Collection Info', 'Privacy Settings', 'Upload Assets', 'Deploy'];

  return (
    <PageWrapper>
      <Container>
        <PageHeader>
          <h1>🚀 Launch a Collection</h1>
          <p>Deploy an encrypted NFT collection on Sepolia using Zama FHE — your metadata stays private.</p>
        </PageHeader>

        {!account && (
          <ConnectPrompt>
            <div className="icon">🔐</div>
            <h3>Connect Your Wallet</h3>
            <p>You need to connect a wallet to launch a collection on Sepolia testnet.</p>
            <Button $size="lg" onClick={connectWallet}>Connect Wallet</Button>
          </ConnectPrompt>
        )}

        <Steps>
          {stepLabels.map((label, i) => (
            <Step key={i} $active={step === i + 1} $done={step > i + 1}>
              <div className="num">{step > i + 1 ? '✓' : i + 1}</div>
              <div className="label">{label}</div>
            </Step>
          ))}
        </Steps>

        <Layout>
          <div>
            {step === 1 && (
              <FormCard>
                <SectionLabel>📝 Collection Details</SectionLabel>

                <FormGroup>
                  <label>Collection Name *</label>
                  <Input placeholder="e.g. Encrypted Phantoms" value={formData.name}
                    onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} />
                </FormGroup>

                <FormGroup>
                  <label>Token Symbol *</label>
                  <Input placeholder="e.g. PHNTM" value={formData.symbol}
                    onChange={e => setFormData(f => ({ ...f, symbol: e.target.value }))} />
                  <div className="hint">3–5 uppercase characters used as the ticker for your token</div>
                </FormGroup>

                <FormGroup>
                  <label>Description</label>
                  <Textarea placeholder="Describe your collection, its story, and what makes it unique…"
                    value={formData.description}
                    onChange={e => setFormData(f => ({ ...f, description: e.target.value }))}
                    style={{ minHeight: 120 }} />
                </FormGroup>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <FormGroup>
                    <label>Total Supply</label>
                    <Input type="number" placeholder="1000" value={formData.supply}
                      onChange={e => setFormData(f => ({ ...f, supply: e.target.value }))} />
                  </FormGroup>
                  <FormGroup>
                    <label>Creator Royalty (%)</label>
                    <Input type="number" placeholder="5" min="0" max="15" value={formData.royalty}
                      onChange={e => setFormData(f => ({ ...f, royalty: e.target.value }))} />
                    <div className="hint">Max 15%</div>
                  </FormGroup>
                </div>

                <FormGroup>
                  <label>Category</label>
                  <Select>
                    <option>Art</option>
                    <option>Collectibles</option>
                    <option>Gaming</option>
                    <option>Music</option>
                    <option>Photography</option>
                    <option>Virtual Worlds</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <label>Traits / Attributes</label>
                  <TraitsBuilder>
                    {traits.map((t, i) => (
                      <TraitRow key={i}>
                        <SmallInput placeholder="Trait type (e.g. Eyes)" value={t.type}
                          onChange={e => updateTrait(i, 'type', e.target.value)} />
                        <SmallInput placeholder="Value (e.g. Laser)" value={t.value}
                          onChange={e => updateTrait(i, 'value', e.target.value)} />
                        <DeleteBtn onClick={() => removeTrait(i)}>×</DeleteBtn>
                      </TraitRow>
                    ))}
                    <Button $variant="ghost" $size="sm" onClick={addTrait}>+ Add Trait</Button>
                  </TraitsBuilder>
                </FormGroup>

                <Button onClick={() => setStep(2)} style={{ width: '100%' }} $size="lg">
                  Continue → Privacy Settings
                </Button>
              </FormCard>
            )}

            {step === 2 && (
              <FormCard>
                <SectionLabel>🔒 Privacy & Encryption Settings</SectionLabel>

                <p style={{ color: '#94A3B8', fontSize: 14, marginBottom: 24, lineHeight: 1.6 }}>
                  Choose how your NFT data is encrypted on Sepolia. ShadeMarket uses Zama's Fully Homomorphic Encryption (FHE) to keep ownership and metadata private.
                </p>

                <PrivacyOption $active={privacy === 'fhe'} onClick={() => setPrivacy('fhe')}>
                  <div className="radio" $active={privacy === 'fhe'} />
                  <div className="text">
                    <div className="name">🔒 Full FHE Encryption (Recommended)</div>
                    <div className="desc">All ownership data, bids, and trait metadata are fully encrypted using Zama FHE. The blockchain computes on ciphertexts — no plaintext ever exposed on-chain.</div>
                  </div>
                </PrivacyOption>

                <PrivacyOption $active={privacy === 'partial'} onClick={() => setPrivacy('partial')}>
                  <div className="radio" $active={privacy === 'partial'} />
                  <div className="text">
                    <div className="name">🔐 Partial Encryption</div>
                    <div className="desc">Only ownership and bid data are encrypted. Traits and metadata are public. Good for art-focused collections where public display matters.</div>
                  </div>
                </PrivacyOption>

                <PrivacyOption $active={privacy === 'public'} onClick={() => setPrivacy('public')}>
                  <div className="radio" $active={privacy === 'public'} />
                  <div className="text">
                    <div className="name">🌐 Public (No Encryption)</div>
                    <div className="desc">Standard ERC-721 deployment. All data is public on-chain. No FHE applied.</div>
                  </div>
                </PrivacyOption>

                <FormGroup style={{ marginTop: 24 }}>
                  <label>Mint Price (ETH)</label>
                  <Input type="number" placeholder="0.05" step="0.001" />
                  <div className="hint">Price per NFT during public mint. Set 0 for free mint.</div>
                </FormGroup>

                <FormGroup>
                  <label>Mint Type</label>
                  <Select>
                    <option>Public Mint</option>
                    <option>Whitelist Only</option>
                    <option>Dutch Auction</option>
                    <option>Private Sale</option>
                  </Select>
                </FormGroup>

                <div style={{ display: 'flex', gap: 10 }}>
                  <Button $variant="outline" onClick={() => setStep(1)} style={{ flex: 1 }}>← Back</Button>
                  <Button onClick={() => setStep(3)} style={{ flex: 2 }} $size="lg">Continue → Upload Assets</Button>
                </div>
              </FormCard>
            )}

            {step === 3 && (
              <FormCard>
                <SectionLabel>🖼 Upload Assets</SectionLabel>

                <FormGroup>
                  <label>Collection Banner</label>
                  <UploadZone>
                    <div className="icon">🏔</div>
                    <div className="title">Drop banner image here</div>
                    <div className="sub">Recommended: 1400×400px · PNG, JPG, GIF, WEBP</div>
                  </UploadZone>
                </FormGroup>

                <FormGroup>
                  <label>Collection Logo / Avatar</label>
                  <UploadZone>
                    <div className="icon">🖼</div>
                    <div className="title">Drop logo image here</div>
                    <div className="sub">Recommended: 350×350px · PNG, JPG, GIF, WEBP</div>
                  </UploadZone>
                </FormGroup>

                <FormGroup>
                  <label>NFT Assets (Bulk Upload)</label>
                  <UploadZone>
                    <div className="icon">📦</div>
                    <div className="title">Drop all NFT images here</div>
                    <div className="sub">Files will be auto-matched to metadata by filename (e.g. 1.png → 1.json)</div>
                  </UploadZone>
                </FormGroup>

                <FormGroup>
                  <label>Metadata JSON (Optional)</label>
                  <UploadZone>
                    <div className="icon">📄</div>
                    <div className="title">Upload metadata JSON files</div>
                    <div className="sub">ERC-721 standard JSON format. Traits must match what you defined.</div>
                  </UploadZone>
                </FormGroup>

                <div style={{ display: 'flex', gap: 10 }}>
                  <Button $variant="outline" onClick={() => setStep(2)} style={{ flex: 1 }}>← Back</Button>
                  <Button onClick={() => setStep(4)} style={{ flex: 2 }} $size="lg">Continue → Deploy</Button>
                </div>
              </FormCard>
            )}

            {step === 4 && (
              <FormCard>
                <SectionLabel>⛓ Deploy to Sepolia</SectionLabel>

                <div style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 12, padding: 20, marginBottom: 24 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, color: '#F1F5F9' }}>📋 Deployment Summary</div>
                  {[
                    ['Name', formData.name || 'My Collection'],
                    ['Symbol', formData.symbol || 'NFT'],
                    ['Supply', formData.supply],
                    ['Royalty', `${formData.royalty}%`],
                    ['Privacy', privacy === 'fhe' ? '🔒 Full FHE' : privacy === 'partial' ? '🔐 Partial' : '🌐 Public'],
                    ['Network', 'Sepolia Testnet'],
                    ['Est. Gas', '~0.02 ETH'],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 14 }}>
                      <span style={{ color: '#64748B' }}>{k}</span>
                      <span style={{ color: '#F1F5F9', fontWeight: 600 }}>{v}</span>
                    </div>
                  ))}
                </div>

                <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12, padding: 16, marginBottom: 24, fontSize: 13, color: '#10B981' }}>
                  ✓ Zama FHE contracts will be deployed alongside your ERC-721 to handle encrypted ownership and bidding.
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <Button $variant="outline" onClick={() => setStep(3)} style={{ flex: 1 }}>← Back</Button>
                  <Button $size="lg" style={{ flex: 2 }} disabled={!account}>
                    {account ? '🚀 Deploy Collection' : 'Connect Wallet First'}
                  </Button>
                </div>
              </FormCard>
            )}
          </div>

          {/* Preview sidebar */}
          <PreviewCard>
            <PreviewHeader>Live Preview</PreviewHeader>
            <PreviewImg>
              <span>🖼</span>
              <div style={{ position: 'absolute', bottom: 10, right: 10 }}>
                <EncryptedBadge>🔒 FHE</EncryptedBadge>
              </div>
            </PreviewImg>
            <PreviewInfo>
              <div style={{ fontFamily: 'Space Grotesk', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>
                {formData.name || 'Your Collection'}
              </div>
              <div style={{ fontSize: 13, color: '#64748B', fontFamily: 'Space Mono', marginBottom: 12 }}>
                {formData.symbol || 'TICK'} · {formData.supply} items
              </div>
              <div style={{ fontSize: 13, color: '#94A3B8', lineHeight: 1.6, marginBottom: 16 }}>
                {formData.description || 'Your collection description will appear here.'}
              </div>
              {traits.filter(t => t.type).map((t, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '4px 0', color: '#64748B', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <span>{t.type}</span><span style={{ color: '#A78BFA' }}>{t.value}</span>
                </div>
              ))}
            </PreviewInfo>
          </PreviewCard>
        </Layout>
      </Container>
    </PageWrapper>
  );
}
