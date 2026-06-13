import styled, { keyframes, css } from 'styled-components';

const shimmerAnim = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

export const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: ${({ $size }) => $size === 'sm' ? '8px 16px' : $size === 'lg' ? '14px 32px' : '10px 22px'};
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: ${({ $size }) => $size === 'sm' ? '13px' : $size === 'lg' ? '16px' : '14px'};
  font-weight: 600;
  font-family: ${({ theme }) => theme.fonts.display};
  cursor: pointer;
  transition: all 0.2s;
  border: none;

  ${({ $variant, theme }) => $variant === 'outline' ? css`
    background: transparent;
    border: 1px solid ${theme.colors.border};
    color: ${theme.colors.text};
    &:hover { border-color: ${theme.colors.primary}; background: ${theme.colors.primaryGlow}; }
  ` : $variant === 'ghost' ? css`
    background: transparent;
    color: ${theme.colors.textMuted};
    &:hover { color: ${theme.colors.text}; background: ${theme.colors.bgElevated}; }
  ` : $variant === 'accent' ? css`
    background: linear-gradient(135deg, ${theme.colors.accent}, #0EA5E9);
    color: white;
    box-shadow: 0 0 20px ${theme.colors.accentGlow};
    &:hover { transform: translateY(-1px); box-shadow: 0 4px 24px ${theme.colors.accentGlow}; }
  ` : css`
    background: linear-gradient(135deg, ${theme.colors.primary}, #4F46E5);
    color: white;
    box-shadow: 0 0 20px ${theme.colors.primaryGlow};
    &:hover { transform: translateY(-1px); box-shadow: 0 4px 24px ${theme.colors.primaryGlow}; }
  `}

  &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
  transition: all 0.25s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
    transform: translateY(-3px);
    box-shadow: 0 8px 32px rgba(124, 58, 237, 0.2);
  }
`;

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;

  ${({ $type, theme }) => {
    const map = {
      success: ['rgba(16,185,129,0.15)', theme.colors.success, 'rgba(16,185,129,0.3)'],
      danger: ['rgba(239,68,68,0.15)', theme.colors.danger, 'rgba(239,68,68,0.3)'],
      warning: ['rgba(245,158,11,0.15)', theme.colors.warning, 'rgba(245,158,11,0.3)'],
      primary: [theme.colors.primaryGlow, theme.colors.primary, theme.colors.border],
      accent: [theme.colors.accentGlow, theme.colors.accent, theme.colors.accentGlow],
    };
    const [bg, color, border] = map[$type] || map.primary;
    return css`background:${bg}; color:${color}; border: 1px solid ${border};`;
  }}
`;

export const EncryptedBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: linear-gradient(90deg, rgba(124,58,237,0.2), rgba(6,182,212,0.2));
  border: 1px solid rgba(124,58,237,0.4);
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  color: ${({ theme }) => theme.colors.accent};
  background-size: 200% auto;
  animation: ${shimmerAnim} 3s linear infinite;
`;

export const SectionTitle = styled.div`
  margin-bottom: 28px;

  h2 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: clamp(22px, 3vw, 30px);
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 6px;
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 15px;
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${({ $min }) => $min || '240px'}, 1fr));
  gap: ${({ $gap }) => $gap || '20px'};
`;

export const PriceTag = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ $size }) => $size || '15px'};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const MutedText = styled.span`
  font-size: ${({ $size }) => $size || '13px'};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const Divider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.colors.border};
  margin: ${({ $my }) => $my ? `${$my}px 0` : '0'};
`;

export const PageWrapper = styled.div`
  padding-top: 88px;
  min-height: 100vh;
`;

export const Container = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
`;

export const StatBox = styled.div`
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 16px 20px;
  text-align: center;

  .label {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.textDim};
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-bottom: 6px;
  }

  .value {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 20px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
  }

  .sub {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-top: 2px;
  }
`;

export const Input = styled.input`
  width: 100%;
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 12px 16px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s;
  font-family: ${({ theme }) => theme.fonts.body};

  &::placeholder { color: ${({ theme }) => theme.colors.textDim}; }
  &:focus { border-color: ${({ theme }) => theme.colors.primary}; box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primaryGlow}; }
`;

export const Textarea = styled.textarea`
  width: 100%;
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 12px 16px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s;
  resize: vertical;
  font-family: ${({ theme }) => theme.fonts.body};
  min-height: 100px;

  &::placeholder { color: ${({ theme }) => theme.colors.textDim}; }
  &:focus { border-color: ${({ theme }) => theme.colors.primary}; box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primaryGlow}; }
`;

export const Select = styled.select`
  width: 100%;
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 12px 16px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 15px;
  outline: none;
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.body};

  &:focus { border-color: ${({ theme }) => theme.colors.primary}; }
  option { background: ${({ theme }) => theme.colors.bgCard}; }
`;

export const FormGroup = styled.div`
  margin-bottom: 24px;

  label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.6px;
    margin-bottom: 8px;
  }

  .hint {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.textDim};
    margin-top: 6px;
  }
`;

export const Tag = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  transition: all 0.15s;

  &:hover, &.active {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.primaryGlow};
  }
`;
