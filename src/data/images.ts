import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/projects/**/*.webp', { eager: true });

/** "blaugrana/stadium" is src/assets/projects/blaugrana/stadium.webp. */
export const picture = (name: string): ImageMetadata => {
  const found = Object.entries(files).find(([path]) => path.endsWith(`/${name}.webp`));
  if (!found) throw new Error(`No picture called ${name}`);
  return found[1].default;
};
