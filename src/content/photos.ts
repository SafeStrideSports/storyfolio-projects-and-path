import tissueImage from '@/assets/nist-tissue-engineering.webp.asset.json';
import medicalHeadshot from '@/assets/dev-medical-headshot.webp.asset.json';
import outdoorPortrait from '@/assets/dev-outdoor-portrait.webp.asset.json';
import speakingPhoto from '@/assets/dev-speaking.webp.asset.json';
import whitecoatDark from '@/assets/dev-whitecoat-dark.webp.asset.json';
import bwPortrait from '@/assets/dev-bw-portrait.webp.asset.json';
import sealPhoto from '@/assets/presidential-internship-seal.webp.asset.json';
import safestrideField from '@/assets/safestride-field-concept.webp.asset.json';
import ankleAngle from '@/assets/ankle-angle-measurement.webp.asset.json';

export type Photo = { src: string; width: number; height: number; alt: string };

// Keep asset pointers as the source of URLs. Contextual research imagery is credited, never presented as Dev’s work.
// Held back on purpose: the video-call screenshot, the uncropped white coat photo with the wrong badge,
// and the plantar pressure heat map (provenance unconfirmed).
export const photos = {
  tissue: { src: tissueImage.url, width: 1800, height: 416, alt: 'NIST tissue engineering image showing three porous scaffold structures with a five-millimeter scale bar' },
  hero: { src: whitecoatDark.url, width: 1600, height: 1285, alt: 'Dev Lochan in a white coat and dark tie against a dark background, smiling' },
  medical: { src: medicalHeadshot.url, width: 1000, height: 1400, alt: 'Dev Lochan wearing his Penn State College of Medicine white coat' },
  outdoor: { src: outdoorPortrait.url, width: 1600, height: 900, alt: 'Dev Lochan in a navy suit outdoors on the Penn State campus' },
  speaking: { src: speakingPhoto.url, width: 1400, height: 349, alt: 'Dev Lochan speaking into a microphone in front of a seated audience in a gymnasium' },
  bw: { src: bwPortrait.url, width: 518, height: 500, alt: 'Black-and-white portrait of Dev Lochan in a suit and striped tie' },
  seal: { src: sealPhoto.url, width: 1600, height: 1200, alt: 'Dev Lochan beneath the seal of The Pennsylvania State University during his Presidential Internship' },
  safestride: { src: safestrideField.url, width: 1600, height: 1077, alt: 'SafeStride brand concept image: Dev Lochan reviewing a tablet with an athlete on a football field' },
  ankle: { src: ankleAngle.url, width: 900, height: 1251, alt: 'Rear view of a lower leg and heel with green and blue lines marking a 172 degree ankle angle' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const tissueCredit = { caption: 'Tissue engineering scaffold structures. Credit: NIST (public-domain U.S. government work). Contextual research imagery, not a photograph of my Penn State laboratory work.', url: 'https://commons.wikimedia.org/wiki/File:Tissue_Engineering_(5884978959).jpg' };
