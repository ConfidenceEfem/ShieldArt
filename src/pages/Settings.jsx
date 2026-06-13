import { useState } from 'react';
import styled from 'styled-components';
import { PageWrapper, Container, Button, FormGroup, Input } from '../components/UI';
import { useWallet } from '../context/WalletContext';

const PageHeader = styled.div`
  padding: 48px 0 36px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: 40px;
  h1 { font-family: ${({ theme }) => theme.fonts.display}; font-size: clamp(28px, 4vw, 40px); font-weight: 700; margin-bottom: 8px; }
  p { color: ${({ theme }) => theme.colors.textMuted}; font-size: 15px; }
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 32px;
  align-items: start;
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const SideNav = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
  position: sticky;
  top: 88px;
`;

const NavItem = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: ${({ $active }) => $active ? 600 : 400};
  color: ${({ $active, theme }) => $active ? theme.colors.text : theme.colors.textMuted};
  background: ${({ $active, theme }) => $active ? theme.colors.bgElevated : 'transparent'};
  border-left: 2px solid ${({ $active, theme }) => $active ? theme.colors.primary : 'transparent'};
  text-align: left;
  cursor: pointer;
  transition: all 0.15s;
  &:hover { background: ${({ theme }) => theme.colors.bgElevated}; color: ${({ theme }) => theme.colors.text}; }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.xl};
  padding: 32px;
  margin-bottom: 20px;
`;

const CardTitle = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 18px; font-weight: 700;
  margin-bottom: 6px;
`;

const CardDesc = styled.div`
  font-size: 13px; color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 24px; padding-bottom: 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Toggle = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid rgba(255,255,255,0.04);

  .info { .label { font-size: 14px; font-weight: 600; margin-bottom: 3px; } .desc { font-size: 12px; color: ${({ theme }) => theme.colors.textMuted}; } }
`;

const Switch = styled.button`
  width: 44px; height: 24px;
  border-radius: 12px;
  background: ${({ $on, theme }) => $on ? theme.colors.primary : theme.colors.bgElevated};
  border: 1px solid ${({ $on, theme }) => $on ? theme.colors.primary : theme.colors.border};
  position: relative;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;

  &::after {
    content: '';
    position: absolute;
    top: 3px;
    left: ${({ $on }) => $on ? '23px' : '3px'};
    width: 16px; height: 16px;
    border-radius: 50%;
    background: white;
    transition: left 0.2s;
    box-shadow: 0 1px 4px rgba(0,0,0,0.3);
  }
`;

const AvatarUpload = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
`;

const AvatarCircle = styled.div`
  width: 72px; height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
  display: flex; align-items: center; justify-content: center;
  font-size: 28px;
  border: 2px solid ${({ theme }) => theme.colors.border};
  flex-shrink: 0;
`;

const DangerZone = styled(Card)`
  border-color: rgba(239,68,68,0.3);
  background: rgba(239,68,68,0.05);
`;

const ConnectPrompt = styled.div`
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 48px;
  text-align: center;
  .icon { font-size: 48px; margin-bottom: 16px; }
  h3 { font-family: ${({ theme }) => theme.fonts.display}; font-size: 20px; font-weight: 700; margin-bottom: 8px; }
  p { color: ${({ theme }) => theme.colors.textMuted}; font-size: 14px; margin-bottom: 24px; }
`;

const sections = [
  { id: 'profile', label: '👤 Profile', icon: '👤' },
  { id: 'notifications', label: '🔔 Notifications', icon: '🔔' },
  { id: 'privacy', label: '🔒 Privacy & FHE', icon: '🔒' },
  { id: 'wallet', label: '👛 Wallet', icon: '👛' },
  { id: 'danger', label: '⚠ Danger Zone', icon: '⚠' },
];

export default function Settings() {
  const { account, connectWallet, disconnectWallet, formatAddress } = useWallet();
  const [activeSection, setActiveSection] = useState('profile');
  const [toggles, setToggles] = useState({
    emailSales: true, emailOffers: true, emailMints: false,
    pushAll: false, pushSales: true,
    hideOwnership: true, encryptBids: true, privateHistory: false,
    fheAuctions: true,
  });

  const toggle = (key) => setToggles(t => ({ ...t, [key]: !t[key] }));

  return (
    <PageWrapper>
      <Container>
        <PageHeader>
          <h1>⚙ Settings</h1>
          <p>Manage your profile, privacy, and wallet preferences</p>
        </PageHeader>

        <Layout>
          <SideNav>
            {sections.map(s => (
              <NavItem key={s.id} $active={activeSection === s.id} onClick={() => setActiveSection(s.id)}>
                {s.label}
              </NavItem>
            ))}
          </SideNav>

          <div>
            {!account && (
              <ConnectPrompt>
                <div className="icon">🔐</div>
                <h3>Connect Your Wallet</h3>
                <p>You need to connect a wallet to access settings.</p>
                <Button $size="lg" onClick={connectWallet}>Connect Wallet</Button>
              </ConnectPrompt>
            )}

            {account && activeSection === 'profile' && (
              <Card>
                <CardTitle>Profile Settings</CardTitle>
                <CardDesc>Customize how you appear on ShadeMarket</CardDesc>

                <AvatarUpload>
                  <AvatarCircle>👤</AvatarCircle>
                  <div>
                    <Button $variant="outline" $size="sm" style={{ marginBottom: 8 }}>Upload Avatar</Button>
                    <div style={{ fontSize: 12, color: '#64748B' }}>PNG, JPG, GIF up to 5MB</div>
                  </div>
                </AvatarUpload>

                <FormGroup>
                  <label>Display Name</label>
                  <Input placeholder="Anonymous Trader" />
                </FormGroup>

                <FormGroup>
                  <label>Username</label>
                  <Input placeholder="@username" />
                  <div className="hint">Used in your profile URL: shademarket.io/@username</div>
                </FormGroup>

                <FormGroup>
                  <label>Bio</label>
                  <Input placeholder="Tell the world about yourself…" />
                </FormGroup>

                <FormGroup>
                  <label>Email (private)</label>
                  <Input type="email" placeholder="you@example.com" />
                  <div className="hint">Only used for notifications. Never shared publicly.</div>
                </FormGroup>

                <FormGroup>
                  <label>Twitter / X</label>
                  <Input placeholder="@yourhandle" />
                </FormGroup>

                <FormGroup>
                  <label>Website</label>
                  <Input placeholder="https://yoursite.com" />
                </FormGroup>

                <Button>Save Profile</Button>
              </Card>
            )}

            {account && activeSection === 'notifications' && (
              <Card>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDesc>Choose which events trigger notifications</CardDesc>

                {[
                  ['emailSales', 'Item Sold', 'Get notified when one of your listed NFTs sells'],
                  ['emailOffers', 'Offer Received', 'Get notified when someone makes an offer on your NFT'],
                  ['emailMints', 'Mint Reminders', 'Get reminded before drops you\'ve followed go live'],
                  ['pushAll', 'All Activity', 'Push notifications for all marketplace activity'],
                  ['pushSales', 'Price Alerts', 'Alert when floor price of a watched collection changes 10%+'],
                ].map(([key, label, desc]) => (
                  <Toggle key={key}>
                    <div className="info">
                      <div className="label">{label}</div>
                      <div className="desc">{desc}</div>
                    </div>
                    <Switch $on={toggles[key]} onClick={() => toggle(key)} />
                  </Toggle>
                ))}

                <Button style={{ marginTop: 24 }}>Save Preferences</Button>
              </Card>
            )}

            {account && activeSection === 'privacy' && (
              <Card>
                <CardTitle>🔒 Privacy & FHE Settings</CardTitle>
                <CardDesc>Control how your data is encrypted using Zama Fully Homomorphic Encryption</CardDesc>

                {[
                  ['hideOwnership', 'Encrypt Ownership', 'Your NFT holdings are stored as ciphertexts. No one can see what you own without your key.'],
                  ['encryptBids', 'Encrypt Bids & Offers', 'All bids you place are encrypted on-chain. Sellers can only decrypt accepted offers.'],
                  ['privateHistory', 'Hide Trade History', 'Your past trades and wallet history are not indexed or shown publicly on ShadeMarket.'],
                  ['fheAuctions', 'FHE Auction Participation', 'Participate in fully encrypted auctions where no bids are revealed until settlement.'],
                ].map(([key, label, desc]) => (
                  <Toggle key={key}>
                    <div className="info">
                      <div className="label">{label}</div>
                      <div className="desc">{desc}</div>
                    </div>
                    <Switch $on={toggles[key]} onClick={() => toggle(key)} />
                  </Toggle>
                ))}

                <div style={{ marginTop: 24, padding: 16, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 12, fontSize: 13, color: '#94A3B8', lineHeight: 1.7 }}>
                  🔒 <strong style={{ color: '#F1F5F9' }}>Powered by Zama FHE:</strong> Enabling these options uses homomorphic encryption to protect your data on Sepolia. The network can compute on encrypted values without ever decrypting them.
                </div>

                <Button style={{ marginTop: 20 }}>Save Privacy Settings</Button>
              </Card>
            )}

            {account && activeSection === 'wallet' && (
              <Card>
                <CardTitle>👛 Wallet</CardTitle>
                <CardDesc>Manage your connected wallet and network</CardDesc>

                <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 20, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 12, marginBottom: 24 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Connected</div>
                    <div style={{ fontFamily: 'Space Mono', fontSize: 13, color: '#06B6D4' }}>{account}</div>
                  </div>
                </div>

                <FormGroup>
                  <label>Network</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 10, fontSize: 14, fontWeight: 600, color: '#10B981' }}>
                    ⬡ Sepolia Testnet (Chain ID: 11155111)
                  </div>
                </FormGroup>

                <FormGroup>
                  <label>Sepolia ETH Balance</label>
                  <div style={{ padding: '12px 16px', background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 10, fontFamily: 'Space Mono', fontSize: 18, fontWeight: 700 }}>
                    — ETH <span style={{ fontSize: 13, color: '#64748B', fontWeight: 400 }}>(Connect to view)</span>
                  </div>
                </FormGroup>

                <div style={{ display: 'flex', gap: 10 }}>
                  <Button $variant="outline" as="a" href="https://sepoliafaucet.com" target="_blank" style={{ flex: 1 }}>
                    🚰 Get Sepolia ETH
                  </Button>
                  <Button $variant="outline" style={{ flex: 1 }} onClick={disconnectWallet}>
                    Disconnect Wallet
                  </Button>
                </div>
              </Card>
            )}

            {account && activeSection === 'danger' && (
              <DangerZone>
                <CardTitle style={{ color: '#EF4444' }}>⚠ Danger Zone</CardTitle>
                <CardDesc style={{ borderColor: 'rgba(239,68,68,0.2)' }}>These actions are irreversible. Please proceed with caution.</CardDesc>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid rgba(239,68,68,0.1)' }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>Clear Notification History</div>
                    <div style={{ fontSize: 13, color: '#94A3B8' }}>Permanently delete all your notification records</div>
                  </div>
                  <Button $variant="outline" $size="sm" style={{ borderColor: 'rgba(239,68,68,0.5)', color: '#EF4444' }}>Clear</Button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid rgba(239,68,68,0.1)' }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>Revoke All Approvals</div>
                    <div style={{ fontSize: 13, color: '#94A3B8' }}>Revoke all NFT approvals for this marketplace contract</div>
                  </div>
                  <Button $variant="outline" $size="sm" style={{ borderColor: 'rgba(239,68,68,0.5)', color: '#EF4444' }}>Revoke</Button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0' }}>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>Delete Account Data</div>
                    <div style={{ fontSize: 13, color: '#94A3B8' }}>Remove all off-chain profile data associated with your wallet</div>
                  </div>
                  <Button $size="sm" style={{ background: 'rgba(239,68,68,0.15)', color: '#EF4444', border: '1px solid rgba(239,68,68,0.4)' }}>Delete</Button>
                </div>
              </DangerZone>
            )}
          </div>
        </Layout>
      </Container>
    </PageWrapper>
  );
}
