import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProfileCard from './components/ProfileCard';
import PostFeed from './components/PostFeed';
import { currentUser, posts } from './data';
import { Post } from './types';

const App: React.FC = () => {
  const [postsData, setPostsData] = useState<Post[]>(posts);
  const [activeTab, setActiveTab] = useState<string>('home');

  const handleLike = (postId: string) => {
    setPostsData(prevPosts => 
      prevPosts.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1
          };
        }
        return post;
      })
    );
  };

  const handleBookmark = (postId: string) => {
    setPostsData(prevPosts =>
      prevPosts.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            isBookmarked: !post.isBookmarked
          };
        }
        return post;
      })
    );
  };

  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="content">
          <ProfileCard user={currentUser} />
          <PostFeed 
            posts={postsData} 
            onLike={handleLike} 
            onBookmark={handleBookmark} 
          />
        </main>
        <aside className="right-sidebar">
          <div className="suggestions-card">
            <h3>Who to follow</h3>
            <div className="suggestion-item">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face" 
                alt="Sarah Johnson" 
                className="suggestion-avatar"
              />
              <div className="suggestion-info">
                <span className="suggestion-name">Sarah Johnson</span>
                <span className="suggestion-username">@sarahj</span>
              </div>
              <button className="follow-btn">Follow</button>
            </div>
            <div className="suggestion-item">
              <img 
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face" 
                alt="Mike Rodriguez" 
                className="suggestion-avatar"
              />
              <div className="suggestion-info">
                <span className="suggestion-name">Mike Rodriguez</span>
                <span className="suggestion-username">@mikerod</span>
              </div>
              <button className="follow-btn">Follow</button>
            </div>
          </div>
          <div className="trending-card">
            <h3>Trending Topics</h3>
            <div className="trending-item">
              <span className="trending-tag">#React19</span>
              <span className="trending-count">2.3k posts</span>
            </div>
            <div className="trending-item">
              <span className="trending-tag">#TypeScript</span>
              <span className="trending-count">1.8k posts</span>
            </div>
            <div className="trending-item">
              <span className="trending-tag">#OpenSource</span>
              <span className="trending-count">956 posts</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default App;
