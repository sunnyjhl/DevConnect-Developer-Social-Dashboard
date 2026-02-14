import { Developer, Post } from './types';

export const currentUser: Developer = {
  id: '1',
  name: 'Alex Chen',
  username: '@alexchen',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  bio: 'Full Stack Developer | React & Node.js Enthusiast | Open Source Contributor',
  location: 'San Francisco, CA',
  company: 'TechCorp',
  website: 'https://alexchen.dev',
  techStack: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS'],
  stats: {
    followers: 1250,
    following: 420,
    posts: 89
  },
  isOnline: true
};

export const developers: Developer[] = [
  currentUser,
  {
    id: '2',
    name: 'Sarah Johnson',
    username: '@sarahj',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    bio: 'UI/UX Designer | Frontend Developer',
    location: 'New York, NY',
    company: 'DesignStudio',
    website: 'https://sarahj.design',
    techStack: ['Figma', 'React', 'CSS', 'Tailwind'],
    stats: {
      followers: 2340,
      following: 180,
      posts: 156
    },
    isOnline: true
  },
  {
    id: '3',
    name: 'Mike Rodriguez',
    username: '@mikerod',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    bio: 'DevOps Engineer | Cloud Architect',
    location: 'Austin, TX',
    company: 'CloudTech',
    website: 'https://mikerod.dev',
    techStack: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    stats: {
      followers: 1890,
      following: 340,
      posts: 234
    },
    isOnline: false
  },
  {
    id: '4',
    name: 'Emily Wang',
    username: '@emilywang',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'Mobile Developer | React Native',
    location: 'Seattle, WA',
    company: 'AppWorks',
    website: 'https://emilywang.io',
    techStack: ['React Native', 'Swift', 'Kotlin', 'Firebase'],
    stats: {
      followers: 980,
      following: 290,
      posts: 67
    },
    isOnline: true
  }
];

export const posts: Post[] = [
  {
    id: '1',
    author: developers[1],
    content: 'Just shipped a new feature using React Server Components! The performance improvement is incredible. Here\'s a quick code snippet of how I implemented the streaming:',
    code: `async function StreamPosts() {
  const posts = await fetchPosts();
  
  return (
    <Suspense fallback={<Skeleton />}>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </Suspense>
  );
}`,
    language: 'typescript',
    likes: 142,
    comments: 28,
    shares: 15,
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    isLiked: false,
    isBookmarked: false
  },
  {
    id: '2',
    author: developers[2],
    content: 'Hot take: Kubernetes is overkill for most startups. Change my mind. 🇺🇸',
    likes: 89,
    comments: 156,
    shares: 12,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    isLiked: true,
    isBookmarked: true
  },
  {
    id: '3',
    author: developers[3],
    content: 'Finally got my React Native app approved for the App Store! 🎉 Took 3 rounds of review but it\'s live now. Check it out!',
    likes: 267,
    comments: 42,
    shares: 34,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    isLiked: false,
    isBookmarked: false
  },
  {
    id: '4',
    author: currentUser,
    content: 'Working on a new TypeScript utility type that extracts only the async methods from a class. Thoughts?',
    code: `type AsyncMethods<T> = {
  [K in keyof T]: T[K] extends (...args: any[]) => Promise<any> ? K : never;
}[keyof T];`,
    language: 'typescript',
    likes: 78,
    comments: 19,
    shares: 8,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
    isLiked: true,
    isBookmarked: false
  },
  {
    id: '5',
    author: developers[1],
    content: 'Design tip: Always use relative units (rem, em) instead of pixels for typography. Your future self will thank you when you need to scale the design. 🎨',
    likes: 203,
    comments: 31,
    shares: 45,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
    isLiked: false,
    isBookmarked: true
  }
];
