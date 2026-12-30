/* Licensed photos (see lib/data/photos.json for the source of each) and their credit line. */
import Image from 'next/image';
import credits from '@/lib/data/photos.json';

type Credit = { title: string; artist: string; lic: string; page: string; w: number; h: number };
const C = credits as Record<string, Credit>;
export const ALT: Record<string, string> = {
  'site-team': 'Site engineers in hard hats and high-visibility vests checking reinforcement on a concrete slab',
  conference: 'A full conference hall listening to a speaker on stage',
  riyadh: 'The Riyadh skyline at sunset with the Kingdom Centre tower',
  'crane-crew': 'Two crane technicians in orange workwear working together on a tower crane',
  'crane-climber': 'A technician in a safety harness leaning out from a tower crane jib',
  'hvac-room': 'An HVAC plant room under construction with overhead ductwork and a worker on a lift',
  ductwork: 'A worker on a mobile platform installing overhead ductwork in a services corridor',
  'kafd-night': 'King Abdullah Financial District towers in Riyadh lit up at night'
};

export function Photo({ k, cls, caption }: { k: string; cls?: string; caption?: string }) {
  const c = C[k];
  if (!c) throw new Error('No photo ' + k);
  const eager = !!cls && cls.includes('eager');
  return (
    <figure className={'photo ' + (cls || '')}>
      <Image src={'/img/' + k + '.jpg'} alt={ALT[k] || ''} width={1280} height={Math.round((1280 * c.h) / c.w)} priority={eager} sizes="(max-width: 900px) 100vw, 50vw" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function PhotoCredits({ keys }: { keys: string[] }) {
  return (
    <div className="container">
      <p className="foot__credits photo-credits">
        {keys.map(k => {
          const c = C[k];
          return (
            <span key={k}>
              Photo: <a href={c.page}>{c.title.replace(/\.jpe?g$/i, '')}</a> by {c.artist}, {c.lic}{/SA/.test(c.lic) ? ', cropped and resized' : ', resized'}.{' '}
            </span>
          );
        })}
      </p>
    </div>
  );
}
