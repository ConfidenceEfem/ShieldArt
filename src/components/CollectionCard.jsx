import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Card = styled(Link)`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
    background: ${({ theme }) => theme.colors.bgElevated};
    transform: translateX(4px);
  }
`;

const Rank = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textDim};
  width: 24px;
  flex-shrink: 0;
  text-align: center;
`;

const Img = styled.img`
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.radii.md};
  object-fit: cover;
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const Info = styled.div`
  flex: 1;
  min-width: 0;
`;

const Name = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 600;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const FloorLabel = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textDim};
  margin-top: 2px;
`;

const FloorVal = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 600;
`;

const Stats = styled.div`
  text-align: right;
  flex-shrink: 0;
`;

const Volume = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

const Change = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: ${({ $positive, theme }) => $positive ? theme.colors.success : theme.colors.danger};
  margin-top: 2px;
`;

export default function CollectionCard({ collection, rank }) {
  return (
    <Card to={`/collection/${collection.id}`}>
      <Rank>#{rank}</Rank>
      <Img src={collection.image} alt={collection.name} />
      <Info>
        <Name>{collection.name}</Name>
        <FloorLabel>Floor: <FloorVal>{collection.floorPrice} ETH</FloorVal></FloorLabel>
      </Info>
      <Stats>
        <Volume>{collection.volume} ETH</Volume>
        <Change $positive={collection.changePositive}>{collection.change}</Change>
      </Stats>
    </Card>
  );
}
