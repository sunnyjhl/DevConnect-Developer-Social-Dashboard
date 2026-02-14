import React from 'react';
import { Post as PostType } from '../types';

interface PostProps {
  post: PostType;
  onLike: (postId: string) => void;
  onBookmark: (postId: string) => void;
}

const Post: React.FC<PostProps> = ({ post, onLike, onBookmark }) => {
  const formatTimeAgo = (date: Date): string => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
    return `${Math.floor(diffInSeconds / 86400)}d`;
  };

  const handleCopyCode = () => {
    if (post.code) {
      navigator.clipboard.writeText(post.code);
    }
  };

  return (
    <article className="post">
      <div className="post-header">
        <img src={post.author.avatar} alt={post.author.name} className="post-avatar" />
        <div className="post-author-info">
          <span className="post-author-name">
            {post.author.name}
            {post.author.isOnline && (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10" fill="#10b981" />
              </svg>
            )}
          </span>
          <span className="post-author-username">{post.author.username}</span>
        </div>
        <span className="post-time">{formatTimeAgo(post.timestamp)}</span>
        <button className="post-menu">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="19" r="2" />
          </svg>
        </button>
      </div>
      
      <div className="post-content">
        {post.content}
      </div>
      
      {post.code && (
        <div className="post-code">
          <div className="code-header">
            <span className="code-language">{post.language || 'code'}</span>
            <button className="code-copy" onClick={handleCopyCode}>
              Copy
            </button>
          </div>
          <pre><code>{post.code}</code></pre>
        </div>
      )}
      
      <div className="post-actions">
        <div className="post-actions-left">
          <button 
            className={`post-action-btn ${post.isLiked ? 'liked' : ''}`}
            onClick={() => onLike(post.id)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill={post.isLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span>{post.likes}</span>
          </button>
          
          <button className="post-action-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            <span>{post.comments}</span>
          </button>
          
          <button className="post-action-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="18" cy="5" r="3"></circle>
              <circle cx="6" cy="12" r="3"></circle>
              <circle cx="18" cy="19" r="3"></circle>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
            <span>{post.shares}</span>
          </button>
        </div>
        
        <div className="post-actions-right">
          <button 
            className={`post-action-btn ${post.isBookmarked ? 'bookmarked' : ''}`}
            onClick={() => onBookmark(post.id)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill={post.isBookmarked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};

export default Post;
