import React from 'react';
import { Developer } from '../types';

interface ProfileCardProps {
  user: Developer;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
  return (
    <div className="profile-card">
      <div className="profile-banner"></div>
      <div className="profile-content">
        <div className="profile-header">
          <div className="profile-avatar-wrapper">
            <img src={user.avatar} alt={user.name} className="profile-avatar" />
            {user.isOnline && <span className="online-indicator"></span>}
          </div>
          <div className="profile-actions">
            <button className="profile-btn primary">Follow</button>
            <button className="profile-btn secondary">Message</button>
          </div>
        </div>
        
        <h1 className="profile-name">{user.name}</h1>
        <p className="profile-username">{user.username}</p>
        <p className="profile-bio">{user.bio}</p>
        
        <div className="profile-meta">
          <span className="profile-meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            {user.location}
          </span>
          <span className="profile-meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            {user.company}
          </span>
          <span className="profile-meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="2" y1="12" x2="22" y2="12"></line>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>
            <a href={user.website} target="_blank" rel="noopener noreferrer">
              {user.website.replace('https://', '')}
            </a>
          </span>
        </div>
        
        <div className="profile-tech-stack">
          {user.techStack.map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>
        
        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-value">{user.stats.followers.toLocaleString()}</span>
            <span className="stat-label">Followers</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{user.stats.following.toLocaleString()}</span>
            <span className="stat-label">Following</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{user.stats.posts}</span>
            <span className="stat-label">Posts</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
