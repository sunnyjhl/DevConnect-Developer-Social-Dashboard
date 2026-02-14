import React from 'react';
import Post from './Post';
import { Post as PostType } from '../types';

interface PostFeedProps {
  posts: PostType[];
  onLike: (postId: string) => void;
  onBookmark: (postId: string) => void;
}

const PostFeed: React.FC<PostFeedProps> = ({ posts, onLike, onBookmark }) => {
  const [activeFeed, setActiveFeed] = React.useState<string>('latest');

  return (
    <div className="post-feed">
      <div className="feed-header">
        <div className="feed-tabs">
          <button 
            className={`feed-tab ${activeFeed === 'latest' ? 'active' : ''}`}
            onClick={() => setActiveFeed('latest')}
          >
            Latest
          </button>
          <button 
            className={`feed-tab ${activeFeed === 'following' ? 'active' : ''}`}
            onClick={() => setActiveFeed('following')}
          >
            Following
          </button>
          <button 
            className={`feed-tab ${activeFeed === 'popular' ? 'active' : ''}`}
            onClick={() => setActiveFeed('popular')}
          >
            Popular
          </button>
        </div>
      </div>

      {posts.map((post) => (
        <Post 
          key={post.id} 
          post={post} 
          onLike={onLike}
          onBookmark={onBookmark}
        />
      ))}
    </div>
  );
};

export default PostFeed;
