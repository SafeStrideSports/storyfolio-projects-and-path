import medicalHeadshot from '@/assets/dev-medical-headshot.webp.asset.json';
import outdoorPortrait from '@/assets/dev-outdoor-portrait.webp.asset.json';
import speakingPhoto from '@/assets/dev-speaking.webp.asset.json';

// Uploaded photographs only; keep asset pointers as the source of each URL.
export const photos = {
  medical: { src: medicalHeadshot.url, width: 1000, height: 1400, alt: 'Dev Lochan wearing his Penn State College of Medicine white coat' },
  outdoor: { src: outdoorPortrait.url, width: 1600, height: 900, alt: 'Dev Lochan in a suit outdoors at Penn State' },
  speaking: { src: speakingPhoto.url, width: 1400, height: 349, alt: 'Dev Lochan speaking into a microphone in front of an audience' },
};
