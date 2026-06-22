
export type Video = {
  id: string;
  title: string;
  uploader: string;
  uploaderAvatar: string;
  views: string;
  uploadedAt: string;
  thumbnailUrl: string;
  videoUrl: string;
  keywords: string;
};

export type Comment = {
  id: string;
  username: string;
  avatarUrl: string;
  timestamp: string;
  text: string;
  likes: number;
};

export type Notification = {
  id: string;
  channel: string;
  avatarUrl: string;
  message: string;
  timestamp: string;
  isRead: boolean;
};


export const videos: Video[] = [
  {
    id: '1',
    title: 'Exploring the Alps on a Motorbike',
    uploader: 'Adventure Seekers',
    uploaderAvatar: 'https://placehold.co/40x40.png',
    views: '1.2M',
    uploadedAt: '2 weeks ago',
    thumbnailUrl: 'https://placehold.co/800x450.png',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    keywords: 'travel, adventure, alps, motorbike'
  },
  {
    id: '2',
    title: 'Ultimate Guide to Baking Sourdough',
    uploader: 'Kitchen Crafts',
    uploaderAvatar: 'https://placehold.co/40x40.png',
    views: '850K',
    uploadedAt: '1 month ago',
    thumbnailUrl: 'https://placehold.co/800x450.png',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    keywords: 'baking, sourdough, cooking, recipe'
  },
  {
    id: '3',
    title: 'How to Code a Website in 10 Minutes',
    uploader: 'CodeWizard',
    uploaderAvatar: 'https://placehold.co/40x40.png',
    views: '2.5M',
    uploadedAt: '3 days ago',
    thumbnailUrl: 'https://placehold.co/800x450.png',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    keywords: 'coding, web development, tutorial, javascript'
  },
  {
    id: '4',
    title: 'Morning Yoga Flow for Beginners',
    uploader: 'Zen Zone',
    uploaderAvatar: 'https://placehold.co/40x40.png',
    views: '500K',
    uploadedAt: '3 weeks ago',
    thumbnailUrl: 'https://placehold.co/800x450.png',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    keywords: 'yoga, fitness, wellness, beginners'
  },
  {
    id: '5',
    title: 'DIY Smart Home Automation',
    uploader: 'Tech Tinkerers',
    uploaderAvatar: 'https://placehold.co/40x40.png',
    views: '780K',
    uploadedAt: '1 week ago',
    thumbnailUrl: 'https://placehold.co/800x450.png',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    keywords: 'diy, smart home, technology, automation'
  },
  {
    id: '6',
    title: 'Painting a Galaxy with Watercolors',
    uploader: 'Artistic Strokes',
    uploaderAvatar: 'https://placehold.co/40x40.png',
    views: '1.1M',
    uploadedAt: '5 days ago',
    thumbnailUrl: 'https://placehold.co/800x450.png',
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    keywords: 'art, painting, watercolor, galaxy'
  },
];

export const shorts: Video[] = videos.slice(0, 3).map(v => ({...v, id: `s-${v.id}`, thumbnailUrl: 'https://placehold.co/405x720.png', videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'}));
export const history: Video[] = videos.slice(3, 6).map(v => ({...v, id: `h-${v.id}`}));
export const channelVideos: Video[] = videos.slice(0, 4).map(v => ({...v, id: `c-${v.id}`}));
export const downloads: Video[] = videos.slice(2, 5).map(v => ({...v, id: `d-${v.id}`}));

export const comments: Comment[] = [
    {
        id: '1',
        username: 'Alex R.',
        avatarUrl: 'https://placehold.co/40x40.png',
        timestamp: '2 hours ago',
        text: 'This is absolutely breathtaking! I need to do this trip myself one day.',
        likes: 125,
    },
    {
        id: '2',
        username: 'Maria G.',
        avatarUrl: 'https://placehold.co/40x40.png',
        timestamp: '5 hours ago',
        text: 'Incredible videography! What camera did you use to shoot this?',
        likes: 78,
    },
    {
        id: '3',
        username: 'Sam T.',
        avatarUrl: 'https://placehold.co/40x40.png',
        timestamp: '1 day ago',
        text: 'Song name? The music fits the vibe perfectly!',
        likes: 230,
    }
];

export const notifications: Notification[] = [
  {
    id: 'n1',
    channel: 'Adventure Seekers',
    avatarUrl: 'https://placehold.co/40x40.png',
    message: 'just uploaded a new video: Exploring the Alps on a Motorbike',
    timestamp: '2 hours ago',
    isRead: false,
  },
  {
    id: 'n2',
    channel: 'Kitchen Crafts',
    avatarUrl: 'https://placehold.co/40x40.png',
    message: 'just uploaded a new video: Ultimate Guide to Baking Sourdough',
    timestamp: '1 day ago',
    isRead: false,
  },
  {
    id: 'n3',
    channel: 'CodeWizard',
    avatarUrl: 'https://placehold.co/40x40.png',
    message: 'is live now: Live Coding Session - Building a React App',
    timestamp: '3 days ago',
    isRead: true,
  },
];

    