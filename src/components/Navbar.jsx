import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { useWallet } from '../context/WalletContext';

const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 68px;
  background: rgba(10, 14, 26, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  padding: 0 24px;
  gap: 32px;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  flex-shrink: 0;

  span.shade { color: ${({ theme }) => theme.colors.primary}; }
  span.market { color: ${({ theme }) => theme.colors.accent}; }
`;

const ShieldIcon = styled.div`
  width: 34px;
  height: 34px;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  box-shadow: 0 0 16px ${({ theme }) => theme.colors.primaryGlow};
`;

const SearchBar = styled.div`
  flex: 1;
  max-width: 440px;
  position: relative;

  input {
    width: 100%;
    background: ${({ theme }) => theme.colors.bgCard};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radii.full};
    padding: 10px 16px 10px 42px;
    color: ${({ theme }) => theme.colors.text};
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;

    &::placeholder { color: ${({ theme }) => theme.colors.textDim}; }
    &:focus { border-color: ${({ theme }) => theme.colors.primary}; }
  }

  .icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.colors.textDim};
    font-size: 15px;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;

  @media (max-width: 768px) { display: none; }
`;

const NavLink = styled(Link)`
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 14px;
  font-weight: 500;
  color: ${({ $active, theme }) => $active ? theme.colors.text : theme.colors.textMuted};
  background: ${({ $active, theme }) => $active ? theme.colors.bgElevated : 'transparent'};
  transition: all 0.15s;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    background: ${({ theme }) => theme.colors.bgElevated};
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
`;

const ConnectBtn = styled.button`
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, #4F46E5);
  color: white;
  padding: 9px 20px;
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 14px;
  font-weight: 600;
  font-family: ${({ theme }) => theme.fonts.display};
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 0 20px ${({ theme }) => theme.colors.primaryGlow};

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 30px ${({ theme }) => theme.colors.primaryGlow};
  }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;

const WalletChip = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.full};
  padding: 6px 14px 6px 8px;
  cursor: pointer;
  position: relative;
  transition: border-color 0.2s;

  &:hover { border-color: ${({ theme }) => theme.colors.primary}; }
`;

const WalletDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.success};
  box-shadow: 0 0 8px ${({ theme }) => theme.colors.success};
`;

const WalletAddr = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
`;

const NetworkBadge = styled.div`
  background: ${({ $ok, theme }) => $ok ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'};
  color: ${({ $ok, theme }) => $ok ? theme.colors.success : theme.colors.danger};
  border: 1px solid ${({ $ok, theme }) => $ok ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'};
  border-radius: ${({ theme }) => theme.radii.full};
  padding: 4px 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.5px;
`;

const Dropdown = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 8px;
  min-width: 180px;
  animation: ${slideDown} 0.15s ease;
  z-index: 200;
`;

const DropItem = styled(Link)`
  display: block;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.bgCard};
    color: ${({ theme }) => theme.colors.text};
  }
`;

const DropBtn = styled.button`
  display: block;
  width: 100%;
  text-align: left;
  padding: 10px 14px;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.danger};
  cursor: pointer;
  transition: all 0.15s;

  &:hover { background: rgba(239,68,68,0.1); }
`;

export default function Navbar() {
  const { pathname } = useLocation();
  const { account, isConnecting, isSepoliaNetwork, connectWallet, disconnectWallet, formatAddress } = useWallet();
  const [showDrop, setShowDrop] = useState(false);

  const links = [
    { label: 'Explore', to: '/explore' },
    { label: 'Drops', to: '/drops' },
    { label: 'Activity', to: '/activity' },
    { label: 'Launch', to: '/launch' },
  ];

  return (
    <Nav>
      <Logo to="/">
        <ShieldIcon>🔒</ShieldIcon>
        <span><span className="shade">Shade</span><span className="market">Market</span></span>
      </Logo>

      <SearchBar>
        <span className="icon">🔍</span>
        <input placeholder="Search collections, NFTs, wallets…" />
      </SearchBar>

      <NavLinks>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} $active={pathname.startsWith(l.to)}>
            {l.label}
          </NavLink>
        ))}
      </NavLinks>

      <NavActions>
        {account ? (
          <>
            <NetworkBadge $ok={isSepoliaNetwork}>
              {isSepoliaNetwork ? '⬡ Sepolia' : '⚠ Wrong Network'}
            </NetworkBadge>
            <WalletChip onClick={() => setShowDrop(v => !v)}>
              <WalletDot />
              <WalletAddr>{formatAddress(account)}</WalletAddr>
              {showDrop && (
                <Dropdown>
                  <DropItem to="/profile" onClick={() => setShowDrop(false)}>👤 My Profile</DropItem>
                  <DropItem to="/my-nfts" onClick={() => setShowDrop(false)}>🖼 My NFTs</DropItem>
                  <DropItem to="/list" onClick={() => setShowDrop(false)}>📋 List NFT</DropItem>
                  <DropBtn onClick={() => { disconnectWallet(); setShowDrop(false); }}>Disconnect</DropBtn>
                </Dropdown>
              )}
            </WalletChip>
          </>
        ) : (
          <ConnectBtn onClick={connectWallet} disabled={isConnecting}>
            {isConnecting ? 'Connecting…' : 'Connect Wallet'}
          </ConnectBtn>
        )}
      </NavActions>
    </Nav>
  );
}
