import { createReader } from '@keystatic/core/reader';
import config from '../../keystatic.config';

const reader = createReader(process.cwd(), config);
export const whatsappNumber = import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '';

export interface Frame {
  src: string;
  alt: string;
}

export interface Artwork extends Frame {
  title: string;
  medium: string;
  size: string;
  price: string;
  inspiration: string;
  gallery?: Frame[];
}

export interface Value {
  title: string;
  body: string;
}

export interface Step {
  title: string;
  text: string;
}

export const site = {
  name: 'Sekerera',
  title: 'Sekerera Wall Art',
  description:
    'Custom, meaningful wall art that tells your story. One wall at a time.',
  email: 'hello@sekerera.com',
};

export const navLinks = [
  { href: '#story', label: 'Our story' },
  { href: '#work', label: 'Work' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#order', label: 'Order' },
];

export const heroFrames: { main: Frame; col: [Frame, Frame] } = {
  main: {
    src: '/images/art-arch.svg',
    alt: 'Framed abstract arch composition with a golden sun',
  },
  col: [
    {
      src: '/images/art-lines.svg',
      alt: 'Framed artwork of stacked horizontal lines with a single green accent',
    },
    {
      src: '/images/art-circle.svg',
      alt: 'Framed dark composition of concentric circles with a golden center',
    },
  ],
};

export const values: Value[] = [
  {
    title: 'Made for you',
    body: 'Create your own one-of-a-kind art decor with us, shaped around your story.',
  },
  {
    title: 'Thoughtfully designed',
    body: 'We take care to understand your ideas and preferences, so your printed piece feels meaningful.',
  },
  {
    title: 'Made to express you',
    body: 'Turn your space into a reflection of your personality and passions, one wall at a time.',
  },
];

export const tickerItems = [
  'Sekerera',
  'One wall at a time',
  'Love. Create. Enjoy.',
  'Made for you',
];

export const orderCopy = {
  heading: 'Start your piece.',
  intro: 'Tell us a little about the idea you have in mind and the story you want it to tell.',
};

export const processSteps: Step[] = [
  {
    title: 'Share your story',
    text: 'Tell us about the name, memory or idea you want on your wall.',
  },
  {
    title: 'Shape the piece',
    text: 'Talk with us about the style, the feeling and where it will hang.',
  },
  {
    title: 'Make it yours',
    text: 'We turn your idea into a personal piece of wall art.',
  },
];

const fallbackSrc = '/images/art-arch.svg';

const fallbackArtworks: Artwork[] = [
  {
    src: '/images/art-arch.svg',
    alt: 'Framed abstract arch composition with a golden sun',
    title: 'Golden Horizon',
    medium: 'Archival pigment print',
    size: '50 × 70 cm',
    price: '$180',
    inspiration:
      'Inspired by early morning light breaking over red clay rooftops after the first rains.',
  },
  {
    src: '/images/art-lines.svg',
    alt: 'Framed artwork of stacked horizontal lines with a single green accent',
    title: 'Quiet Rhythm',
    medium: 'Ink & gouache on cotton rag',
    size: '40 × 50 cm',
    price: '$145',
    inspiration:
      'A study in stillness—repeating horizon lines interrupted by a single stem of new growth.',
  },
  {
    src: '/images/art-circle.svg',
    alt: 'Framed dark composition of concentric circles with a golden center',
    title: 'Still Center',
    medium: 'Mixed media on linen paper',
    size: '60 × 80 cm',
    price: '$240',
    inspiration:
      'Drawn from the quiet focus found around evening fires and shared family stories.',
  },
];

function resolveImagePath(value: unknown, fallback: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    return fallback;
  }
  const clean = value.trim().replace(/^\.\//, '');
  return clean.startsWith('/') ? clean : `/images/artworks/${clean}`;
}

function resolveTitle(rawTitle: unknown, fallbackSlug: string): string {
  if (typeof rawTitle === 'string' && rawTitle.trim().length > 0) {
    return rawTitle.trim();
  }
  if (
    rawTitle &&
    typeof rawTitle === 'object' &&
    'name' in rawTitle &&
    typeof (rawTitle as { name?: unknown }).name === 'string'
  ) {
    return ((rawTitle as { name: string }).name).trim() || fallbackSlug;
  }
  return fallbackSlug;
}

export async function getArtworks(): Promise<Artwork[]> {
  try {
    const entries = await reader.collections.artworks.all();

    if (!entries || entries.length === 0) {
      return fallbackArtworks;
    }

    return entries.map((item) => {
      const data = item.entry;
      const title = resolveTitle(data.title, item.slug);

      const gallery: Frame[] = [];
      if (item.slug === 'koi-love') {
          console.log('[Debug koi-love gallery]:', JSON.stringify(data.gallery));
      }
      for (const extra of data.gallery ?? []) {
        if (typeof extra?.image !== 'string' || extra.image.trim().length === 0) {
          continue;
        }
        gallery.push({
          src: resolveImagePath(extra.image, fallbackSrc),
          alt: extra.alt || `${title}, image ${gallery.length + 2}`,
        });
      }

      return {
        src: resolveImagePath(data.image, fallbackSrc),
        alt: data.alt || title,
        title,
        medium: data.medium || '',
        size: data.size || '',
        price: data.price || '',
        inspiration: data.inspiration || '',
        gallery,
      };
    });
  } catch (err) {
    console.error('[Keystatic] Failed to read artworks:', err);
    return fallbackArtworks;
  }
}

export const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/sekerera.zw' },
  { label: 'Facebook', href: 'https://web.facebook.com/people/Sekerera-Zw/61551833195705/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@sekerera.zw' },
  { label: 'Threads', href: 'https://www.threads.com/@sekerera.zw' },
];