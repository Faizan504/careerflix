import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BIM Professionals Community',
    short_name: 'BIM Community',
    description: 'BIM services delivered by assessed members, and a free community for BIM knowledge, learning and careers.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8f9fc',
    theme_color: '#1b2a4a',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }]
  };
}
