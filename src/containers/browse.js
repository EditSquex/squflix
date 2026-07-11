import React, { useState, useEffect, useContext } from 'react';
import Fuse from 'fuse.js';
import { Card, Loading, Player, Sidebar } from '../components';
import * as ROUTES from '../constants/routes';
import logo from '../logo.svg';
import { FirebaseContext } from '../context/firebase';
import { SelectProfileContainer } from './profiles';
import { FooterContainer } from './footer';
import {
  BrowseWrapper,
  AppViewport,
  MainContent,
  HeroSection,
  TopBar,
  RoundActionButton,
  NotificationDot,
  ProfilePic,
  HeroInfo,
  TitleLogo,
  BadgeRow,
  MaturityBadge,
  RankText,
  HeroDescription,
  ButtonRow,
  PlayCapsule,
  MoreInfoCapsule,
  PrevEpisodeCard,
  ThumbnailWrapper,
  ThumbnailFooter,
  CatalogSection,
  SearchOverlay,
  SearchInputContainer,
  SearchField,
  ProfileSettingsContainer,
  SettingsCard,
  BigAvatar,
  SecondaryButton,
} from './browse.styles';

// Helper to access PlayerContext if needed or wire a Custom play button
import { PlayerContext } from '../components/player/index';

export function BrowseContainer({ slides }) {
  const [category, setCategory] = useState('home'); // Default tab is 'home'
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [slideRows, setSlideRows] = useState([]);

  const { firebase } = useContext(FirebaseContext);
  const user = firebase.auth().currentUser || {};

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, [profile.displayName]);

  // Set up slide rows based on active category
  useEffect(() => {
    if (category === 'home') {
      // Merge series and films for the Home view catalog
      setSlideRows([...(slides.series || []), ...(slides.films || [])]);
    } else if (category === 'series') {
      setSlideRows(slides.series || []);
    } else if (category === 'films') {
      setSlideRows(slides.films || []);
    }
  }, [slides, category]);

  // Fuse search filter
  useEffect(() => {
    if (searchTerm.length > 2) {
      const allRows = [...(slides.series || []), ...(slides.films || [])];
      // Flatten all items into a single array for searching
      const allItems = allRows.reduce((acc, row) => [...acc, ...row.data], []);
      
      const fuse = new Fuse(allItems, { keys: ['description', 'title', 'genre'] });
      const results = fuse.search(searchTerm).map(({ item }) => item);

      if (results.length > 0) {
        // Group search results under a temporary Search row
        setSlideRows([{ title: 'Search Results', data: results }]);
      } else {
        setSlideRows([{ title: 'No results found', data: [] }]);
      }
    } else {
      // Restore rows if search is cleared
      if (category === 'home') {
        setSlideRows([...(slides.series || []), ...(slides.films || [])]);
      } else if (slides[category]) {
        setSlideRows(slides[category]);
      }
    }
  }, [searchTerm, category, slides]);

  // Detect whether item is a series or a film to fix image source paths
  const getItemCategory = (item) => {
    return item.docId && item.docId.startsWith('series') ? 'series' : 'films';
  };

  const handleLogout = () => {
    firebase.auth().signOut();
  };

  const handleBack = () => {
    setCategory('home');
  };

  // Safe wrapper for trigger
  const PlayTrigger = () => {
    const playerContextObj = useContext(PlayerContext);
    const setShowPlayer = playerContextObj ? playerContextObj.setShowPlayer : () => {};
    return (
      <PlayCapsule onClick={() => setShowPlayer(true)}>
        <svg viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
        Play
      </PlayCapsule>
    );
  };

  return profile.displayName ? (
    <>
      {loading ? <Loading src={user.photoURL} /> : <Loading.ReleaseBody />}

      <BrowseWrapper>
        <AppViewport>
        {/* Left Vertical Glass Sidebar */}
        <Sidebar
          activeTab={category}
          onTabChange={(tab) => {
            setCategory(tab);
            setSearchTerm(''); // Clear search on tab switch
          }}
          onLogout={handleLogout}
          onBack={handleBack}
        />

        {/* Right Scrollable Panel */}
        <MainContent>
          
          {/* 1. SEARCH OVERLAY VIEW */}
          {category === 'search' && (
            <SearchOverlay>
              <h2>Search</h2>
              <SearchInputContainer>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <SearchField
                  value={searchTerm}
                  onChange={({ target }) => setSearchTerm(target.value)}
                  placeholder="Titles, people, genres..."
                  autoFocus
                />
              </SearchInputContainer>

              <Card.Group>
                {slideRows.map((slideItem) => (
                  <Card key={`search-${slideItem.title.toLowerCase()}`}>
                    <Card.Title>{slideItem.title}</Card.Title>
                    <Card.Entities>
                      {slideItem.data.map((item) => (
                        <Card.Item key={item.docId} item={item}>
                          <Card.Image src={`/images/${getItemCategory(item)}/${item.genre}/${item.slug}/small.jpg`} />
                          <Card.Meta>
                            <Card.SubTitle>{item.title}</Card.SubTitle>
                            <Card.Text>{item.description}</Card.Text>
                          </Card.Meta>
                        </Card.Item>
                      ))}
                    </Card.Entities>
                    <Card.Feature category="films">
                      <Player>
                        <Player.Button />
                        <Player.Video src="/videos/bunny.mp4" />
                      </Player>
                    </Card.Feature>
                  </Card>
                ))}
              </Card.Group>
            </SearchOverlay>
          )}

          {/* 2. SETTINGS / PROFILE OVERLAY VIEW */}
          {category === 'settings' && (
            <ProfileSettingsContainer>
              <h2>Account Settings</h2>
              <SettingsCard>
                <BigAvatar src={`/images/users/${user.photoURL || '1'}.png`} alt={user.displayName} />
                <div>
                  <h3>Logged in as:</h3>
                  <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '5px 0' }}>{user.displayName}</p>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>{user.email || 'mock-user@squflix.com'}</p>
                </div>
                <SecondaryButton onClick={handleLogout}>
                  Sign Out of Squflix
                </SecondaryButton>
              </SettingsCard>
            </ProfileSettingsContainer>
          )}

          {/* 3. CORE CONTENT VIEW (Home, Series, Films) */}
          {(category === 'home' || category === 'series' || category === 'films') && (
            <>
              {/* Premium Hero Panel */}
              <Player>
                <HeroSection src="/images/misc/stranger-things-bg.png">
                  
                  {/* Top Bar Navigation */}
                  <TopBar>
                    <RoundActionButton>
                      <NotificationDot />
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                      </svg>
                    </RoundActionButton>
                    <ProfilePic
                      src={`/images/users/${user.photoURL || '1'}.png`}
                      onClick={() => setCategory('settings')}
                      alt="Profile"
                    />
                  </TopBar>

                  {/* Main Title info (Stranger Things styling) */}
                  <HeroInfo>
                    <TitleLogo>Stranger Things</TitleLogo>
                    <BadgeRow>
                      <MaturityBadge>18+</MaturityBadge>
                      <RankText>#1 in TV Shows Today</RankText>
                    </BadgeRow>
                    <HeroDescription>
                      The 4th season of this sci-fi hit broke Squflix viewership records, hitting the top spot in 91 countries and becoming 'the boldest and bloodiest' (Ready Steady Cut).
                    </HeroDescription>
                    
                    <ButtonRow>
                      {/* Custom play trigger within Player context */}
                      <PlayTrigger />
                      <MoreInfoCapsule onClick={() => alert('Stranger Things Season 4: Max faces the mysterious curse of Vecna in the Upside Down.')}>
                        More info
                      </MoreInfoCapsule>
                    </ButtonRow>
                  </HeroInfo>

                  {/* Bottom Right "Previous Episode" card */}
                  <PrevEpisodeCard>
                    <ThumbnailWrapper onClick={() => alert('Playing the previous recap...')}>
                      <img src="/images/misc/stranger-things-thumb.png" alt="Previous Episode" />
                    </ThumbnailWrapper>
                    <ThumbnailFooter onClick={() => alert('Playing the previous recap...')}>
                      Previous Episode
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </ThumbnailFooter>
                  </PrevEpisodeCard>

                </HeroSection>
                <Player.Video src="/videos/bunny.mp4" />
              </Player>

              {/* Browse Catalog Rows */}
              <CatalogSection>
                <Card.Group>
                  {slideRows.map((slideItem) => (
                    <Card key={`${category}-${slideItem.title.toLowerCase()}`}>
                      <Card.Title>{slideItem.title}</Card.Title>
                      <Card.Entities>
                        {slideItem.data.map((item) => (
                          <Card.Item key={item.docId} item={item}>
                            <Card.Image src={`/images/${getItemCategory(item)}/${item.genre}/${item.slug}/small.jpg`} />
                            <Card.Meta>
                              <Card.SubTitle>{item.title}</Card.SubTitle>
                              <Card.Text>{item.description}</Card.Text>
                            </Card.Meta>
                          </Card.Item>
                        ))}
                      </Card.Entities>
                      <Card.Feature category={category === 'home' ? 'films' : category}>
                        <Player>
                          <Player.Button />
                          <Player.Video src="/videos/bunny.mp4" />
                        </Player>
                      </Card.Feature>
                    </Card>
                  ))}
                </Card.Group>
              </CatalogSection>
              <FooterContainer />
            </>
          )}

        </MainContent>
      </AppViewport>
    </BrowseWrapper>
  </>
  ) : (
    <SelectProfileContainer user={user} setProfile={setProfile} />
  );
}

