import type { ImageMetadata } from 'astro';

// Every image in src/assets/projects/<project>/ shows up on that project's page.
// They are sorted by file name, and the first one is also the card photo on the home page.
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/projects/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true });

export function photosFor(id: string) {
  return Object.entries(files)
    .filter(([path]) => path.split('/').at(-2) === id)
    .map(([path, module]) => ({ name: path.split('/').at(-1)!, src: module.default }))
    .sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));
}
