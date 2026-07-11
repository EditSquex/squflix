import React from 'react';
import { Container, Group, Logo, CircleButton, NavGroup } from './styles/sidebar';

export default function Sidebar({ activeTab, onTabChange, onLogout, onBack, ...restProps }) {
  return (
    <Container {...restProps}>
      <Group>
        {/* Netflix N Logo */}
        <Logo onClick={onBack}>
          <svg viewBox="0 0 28 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M22.9108 0L22.8427 0.170667C17.0656 12.0139 11.2338 23.824 5.31976 35.5947H5.21757V0H0V48H5.08139L5.14949 47.8293C10.9266 35.9861 16.7584 24.176 22.6724 12.4053H22.7746V48H27.9922V0H22.9108Z"
              fill="#E50914"
            />
          </svg>
        </Logo>

        {/* Back Button */}
        <CircleButton onClick={onBack} title="Back">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </CircleButton>
      </Group>

      {/* Main Navigation Stack */}
      <NavGroup>
        {/* Search */}
        <CircleButton
          active={activeTab === 'search'}
          onClick={() => onTabChange('search')}
          title="Search"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </CircleButton>

        {/* Home */}
        <CircleButton
          active={activeTab === 'home'}
          onClick={() => onTabChange('home')}
          title="Home"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        </CircleButton>

        {/* Series / Popcorn (used popcorn shape/cinema icon representation) */}
        <CircleButton
          active={activeTab === 'series'}
          onClick={() => onTabChange('series')}
          title="Series"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect>
            <polyline points="17 2 12 7 7 2"></polyline>
          </svg>
        </CircleButton>

        {/* Films / Watchlist (Star icon) */}
        <CircleButton
          active={activeTab === 'films'}
          onClick={() => onTabChange('films')}
          title="Films"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        </CircleButton>

        {/* Settings (Sliders icon) */}
        <CircleButton
          active={activeTab === 'settings'}
          onClick={() => onTabChange('settings')}
          title="Settings"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="4" y1="21" x2="4" y2="14"></line>
            <line x1="4" y1="10" x2="4" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12" y2="3"></line>
            <line x1="20" y1="21" x2="20" y2="16"></line>
            <line x1="20" y1="12" x2="20" y2="3"></line>
            <line x1="1" y1="14" x2="7" y2="14"></line>
            <line x1="9" y1="8" x2="15" y2="8"></line>
            <line x1="17" y1="16" x2="23" y2="16"></line>
          </svg>
        </CircleButton>
      </NavGroup>

      {/* Logout */}
      <CircleButton onClick={onLogout} title="Sign Out">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
          <polyline points="16 17 21 12 16 7"></polyline>
          <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>
      </CircleButton>
    </Container>
  );
}
