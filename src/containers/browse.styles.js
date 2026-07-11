import styled from 'styled-components/macro';

export const BrowseWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100vw;
  height: 100vh;
  background: radial-gradient(circle at 50% 50%, #150d1a 0%, #080509 60%, #000000 100%);
  overflow: hidden;
`;

export const AppViewport = styled.div`
  display: flex;
  flex-direction: row;
  width: 100vw;
  height: 100vh;
  background: #000000;
  overflow: hidden;
  position: relative;
  box-sizing: border-box;

  @media (min-width: 1200px) {
    width: 95vw;
    height: 90vh;
    border-radius: 28px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.8);
  }
`;

export const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  overflow-y: auto;
  background: #050505;
  position: relative;
`;

export const HeroSection = styled.div`
  position: relative;
  width: 100%;
  min-height: 100%;
  background: linear-gradient(to top, #050505 0%, rgba(5, 5, 5, 0.2) 60%, rgba(0, 0, 0, 0.4) 100%), 
              url(${({ src }) => src || '/images/misc/stranger-things-bg.png'}) center center / cover no-repeat;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 35px 45px;
  box-sizing: border-box;
  flex-shrink: 0;

  @media (max-width: 800px) {
    padding: 25px 20px;
    min-height: 80%;
  }
`;

export const TopBar = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  width: 100%;
  gap: 16px;
  z-index: 10;
`;

export const RoundActionButton = styled.button`
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(20, 20, 20, 0.4);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  outline: none;

  svg {
    width: 20px;
    height: 20px;
    stroke-width: 2;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.25);
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const NotificationDot = styled.span`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 7px;
  height: 7px;
  background: #ff3b30;
  border-radius: 50%;
  box-shadow: 0 0 8px #ff3b30;
`;

export const ProfilePic = styled.img`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.25);
  cursor: pointer;
  transition: all 0.3s ease;
  object-fit: cover;

  &:hover {
    border-color: #e50914;
    transform: scale(1.05);
  }
`;

export const HeroInfo = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 600px;
  margin-bottom: 20px;
  z-index: 10;
  align-self: flex-start;

  @media (max-width: 800px) {
    margin-bottom: 10px;
    max-width: 100%;
  }
`;

export const TitleLogo = styled.h1`
  font-size: 58px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 12px 0;
  text-transform: uppercase;
  letter-spacing: 2px;
  text-shadow: 0 4px 15px rgba(0, 0, 0, 0.85);
  font-family: 'Outfit', sans-serif;
  line-height: 1.1;

  @media (max-width: 800px) {
    font-size: 36px;
  }
`;

export const BadgeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
`;

export const MaturityBadge = styled.span`
  background: #e50914;
  color: white;
  font-weight: 800;
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.3);
`;

export const RankText = styled.span`
  color: rgba(255, 255, 255, 0.95);
  font-size: 14px;
  font-weight: 600;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
`;

export const HeroDescription = styled.p`
  color: rgba(255, 255, 255, 0.85);
  font-size: 16px;
  line-height: 1.6;
  margin: 0 0 28px 0;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);
  font-weight: 300;

  @media (max-width: 800px) {
    font-size: 14px;
  }
`;

export const ButtonRow = styled.div`
  display: flex;
  gap: 14px;
`;

export const PlayCapsule = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: #ffffff;
  color: #000000;
  border: none;
  padding: 14px 32px;
  font-size: 16px;
  font-weight: 700;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  box-shadow: 0 10px 25px rgba(255, 255, 255, 0.1);

  svg {
    width: 14px;
    height: 14px;
    fill: currentColor;
  }

  &:hover {
    background: #e6e6e6;
    transform: translateY(-2px);
    box-shadow: 0 15px 30px rgba(255, 255, 255, 0.2);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const MoreInfoCapsule = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 14px 32px;
  font-size: 16px;
  font-weight: 700;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);

  &:hover {
    background: rgba(255, 255, 255, 0.22);
    border-color: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const PrevEpisodeCard = styled.div`
  position: absolute;
  bottom: 50px;
  right: 45px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  z-index: 10;

  @media (max-width: 800px) {
    position: static;
    align-self: flex-start;
    margin-top: 20px;
    align-items: flex-start;
  }
`;

export const ThumbnailWrapper = styled.div`
  width: 220px;
  height: 124px;
  border-radius: 18px;
  overflow: hidden;
  border: 2px solid rgba(255, 255, 255, 0.12);
  background: #111;
  margin-bottom: 10px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.6);
  transition: all 0.3s ease;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &:hover {
    transform: scale(1.04);
    border-color: #e50914;
  }
`;

export const ThumbnailFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 255, 255, 0.65);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.3s;

  &:hover {
    color: #ffffff;
  }

  svg {
    width: 16px;
    height: 16px;
    stroke-width: 2.5;
  }
`;

export const CatalogSection = styled.div`
  padding: 40px 45px;
  background: #050505;
  box-sizing: border-box;

  @media (max-width: 800px) {
    padding: 20px;
  }
`;

export const SearchOverlay = styled.div`
  padding: 40px 45px;
  background: #050505;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

export const SearchInputContainer = styled.div`
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 12px 20px;
  width: 100%;
  max-width: 600px;
  gap: 12px;

  svg {
    color: rgba(255, 255, 255, 0.5);
    width: 20px;
    height: 20px;
  }
`;

export const SearchField = styled.input`
  background: transparent;
  border: none;
  outline: none;
  color: #ffffff;
  font-size: 16px;
  font-family: inherit;
  width: 100%;

  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }
`;

export const ProfileSettingsContainer = styled.div`
  padding: 40px 45px;
  background: #050505;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

export const SettingsCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 20px;
  padding: 30px;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 20px;
`;

export const BigAvatar = styled.img`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 3px solid #e50914;
  box-shadow: 0 10px 20px rgba(229, 9, 20, 0.2);
`;

export const SecondaryButton = styled.button`
  background: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 10px 24px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    background: #ffffff;
    color: #000000;
  }
`;
