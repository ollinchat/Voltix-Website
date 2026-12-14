/** Hero background videos — drop .mp4 files into /public/videos/ */
export const heroVideos = [
  '/videos/hero-1.mp4',
  '/videos/hero-2.mp4',
  '/videos/hero-3.mp4',
] as const;

/** First-frame posters extracted from the matching hero videos (never stock photos) */
export const heroPosters = [
  '/videos/poster-1.jpg',
  '/videos/poster-2.jpg',
  '/videos/poster-3.jpg',
] as const;

/** Synergy section featured video */
export const synergyVideo = '/videos/jv-synergy-execution.mp4';
export const synergyVideoPoster = '/images/synergy-steel.jpg';
