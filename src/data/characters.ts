import type { CharacterId, CharacterProfile } from '../types/game';

export const CHARACTERS: Record<CharacterId, CharacterProfile> = {
  haruka: {
    id: 'haruka',
    nameJp: { ruby: 'はるか', kana: 'はるか', romaji: 'Haruka' },
    name: 'Haruka',
    role: {
      en: 'Coworker & Tokyo local',
      es: 'Compañera de trabajo en Tokio',
    },
    portraitUrl: '/art/char-haruka-v2.jpg',
    accentColor: '#4A7C59',
  },
  kenji: {
    id: 'kenji',
    nameJp: { ruby: 'けんじ', kana: 'けんじ', romaji: 'Kenji' },
    name: 'Kenji',
    role: {
      en: 'Café & ramen shop owner',
      es: 'Dueño de cafetería y local de ramen',
    },
    portraitUrl: '/art/char-kenji-v2.jpg',
    accentColor: '#2E4A62',
  },
  mika: {
    id: 'mika',
    nameJp: { ruby: 'みか', kana: 'みか', romaji: 'Mika' },
    name: 'Mika',
    role: {
      en: 'Photography enthusiast & classmate',
      es: 'Compañera de clase y aficionada a la fotografía',
    },
    portraitUrl: '/art/char-mika-v2.jpg',
    accentColor: '#C48A2C',
  },
};
