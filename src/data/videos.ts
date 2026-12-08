import { images } from './images';

/** Hero background videos — drop .mp4 files into /public/videos/ */
export const heroVideos = [
  '/videos/hero-1.mp4',
  '/videos/hero-2.mp4',
  '/videos/hero-3.mp4',
] as const;

/** Poster fallbacks when video is loading or unavailable */
export const heroPosters = images.hero;

/** Synergy section featured video */
export const synergyVideo = '/videos/jv-synergy-execution.mp4';
export const synergyVideoPoster = '/images/synergy-steel.jpg';
