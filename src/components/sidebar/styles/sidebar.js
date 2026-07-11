import styled from 'styled-components/macro';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  width: 90px;
  height: 100%;
  background: rgba(15, 15, 15, 0.45);
  backdrop-filter: blur(30px) saturate(170%);
  -webkit-backdrop-filter: blur(30px) saturate(170%);
  border-right: 1px solid rgba(255, 255, 255, 0.06);
  padding: 35px 0;
  box-sizing: border-box;
  z-index: 100;
  flex-shrink: 0;

  @media (max-width: 800px) {
    width: 70px;
    padding: 20px 0;
  }
`;

export const Group = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

export const Logo = styled.div`
  cursor: pointer;
  margin-bottom: 25px;
  transition: transform 0.3s ease;

  svg {
    width: 28px;
    height: 48px;
  }

  &:hover {
    transform: scale(1.08);
  }
`;

export const CircleButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid ${({ active }) => (active ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.06)')};
  background: ${({ active }) => (active ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)')};
  color: ${({ active }) => (active ? '#ffffff' : 'rgba(255, 255, 255, 0.65)')};
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  margin-bottom: 16px;
  outline: none;

  svg {
    width: 18px;
    height: 18px;
    stroke-width: 2;
    transition: transform 0.3s ease;
  }

  &:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.18);
    border-color: rgba(255, 255, 255, 0.25);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 800px) {
    width: 38px;
    height: 38px;
    margin-bottom: 12px;

    svg {
      width: 15px;
      height: 15px;
    }
  }
`;

export const NavGroup = styled(Group)`
  margin: 30px 0;
  gap: 4px;
`;
