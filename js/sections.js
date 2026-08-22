const makePoster = (label, start, end) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${start}"/>
          <stop offset="100%" stop-color="${end}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#g)"/>
      <circle cx="680" cy="100" r="120" fill="rgba(255,255,255,0.12)"/>
      <circle cx="150" cy="330" r="160" fill="rgba(0,0,0,0.15)"/>
      <text x="50%" y="52%" text-anchor="middle" font-size="58" fill="white" font-family="Arial, sans-serif" font-weight="700">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

window.ayushuuSections = [
  {
    title: 'Popular on Ayushuu',
    items: [
      { id: 1, title: 'Bloom', image: 'assets/images/ayushuu-photo-1.jpeg', video: 'assets/videos/ayushuu-video-1.mp4', desc: 'Where the magic began.', meta: '2026 · HD' },
      { id: 2, title: 'Sunrise', image: 'assets/images/ayushuu-photo-2.jpeg', video: 'assets/videos/ayushuu-video-2.mp4', desc: 'A soft start to a beautiful story.', meta: '2026 · 4 min' },
      { id: 3, title: 'Smile', image: 'assets/images/ayushuu-photo-3.jpeg', video: 'assets/videos/ayushuu-video-3.mp4', desc: 'The kind that changes the room.', meta: '2026 · HD' },
      { id: 4, title: 'Glow', image: 'assets/images/ayushuu-photo-4.jpeg', video: 'assets/videos/ayushuu-video-4.mp4', desc: 'Warm light, warm memories.', meta: '2026 · 4 min' },
      { id: 5, title: 'Wonder', image: 'assets/images/ayushuu-photo-5.jpeg', video: 'assets/videos/ayushuu-video-5.mp4', desc: 'A little wonder, a lot of heart.', meta: '2026 · HD' }
    ]
  },
  {
    title: 'Our Favorite Moments',
    items: [
      { id: 6, title: 'Laughter', image: 'assets/images/ayushuu-photo-7.jpeg', video: 'assets/videos/ayushuu-video-6.mp4', desc: 'The moments that made life feel lighter.', meta: '2026 · HD' },
      { id: 7, title: 'Forever', image: 'assets/images/ayushuu-photo-8.jpeg', video: 'assets/videos/ayushuu-video-7.mp4', desc: 'Some memories simply refuse to fade.', meta: '2026 · 4 min' },
      { id: 8, title: 'Dream', image: 'assets/images/ayushuu-photo-9.jpeg', video: 'assets/videos/ayushuu-video-8.mp4', desc: 'A quiet little dream that became the whole world.', meta: '2026 · HD' }
    ]
  },
  {
    title: 'Romantic Classics',
    items: [
      { id: 9, title: 'Us', image: makePoster('Us', '#7a1c2d', '#f7c7b6'), video: 'assets/videos/ayushuu-video-9.mp4', desc: 'The story that always felt right.', meta: '2026 · 4 min' },
      { id: 10, title: 'Warmth', image: makePoster('Warmth', '#1d3557', '#f4a261'), video: 'assets/videos/ayushuu-video-11.mp4', desc: 'Comfort, closeness, and endless affection.', meta: '2026 · HD' }
    ]
  },
  {
    title: 'Comedy & Chaos',
    items: [
      { id: 11, title: 'Velvet', image: makePoster('Velvet', '#2b2d42', '#d4a373'), video: 'assets/videos/ayushuu-video-13.mp4', desc: 'Soft, slow, and beautifully unforgettable.', meta: '2026 · 4 min' }
    ]
  }
];
