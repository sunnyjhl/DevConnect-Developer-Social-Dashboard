export interface Developer {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  company: string;
  website: string;
  techStack: string[];
  stats: {
    followers: number;
    following: number;
    posts: number;
  };
  isOnline: boolean;
}

export interface Post {
  id: string;
  author: Developer;
  content: string;
  code?: string;
  language?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: Date;
  isLiked: boolean;
  isBookmarked: boolean;
}

export interface Comment {
  id: string;
  author: Developer;
  content: string;
  timestamp: Date;
  likes: number;
}
