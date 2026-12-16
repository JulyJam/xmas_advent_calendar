import type { ThemePack } from './types';
import gingerCover from './art/gingerbread-bakery/cover.webp';
import gingerScene1 from './art/gingerbread-bakery/scene-1.webp';
import forestCover from './art/forest-friends/cover.webp';
import forestScene1 from './art/forest-friends/scene-1.webp';
import workshopCover from './art/santas-workshop/cover.webp';
import workshopScene1 from './art/santas-workshop/scene-1.webp';

const empty = { en: { kids: [], adults: [] }, pt: { kids: [], adults: [] } };

/** Themes whose words and quizzes arrive in phase 3. They show in the picker as "coming soon". */
export const gingerbreadBakery: ThemePack = {
  id: 'gingerbread-bakery',
  ready: false,
  name: { en: 'Gingerbread Bakery', pt: 'Confeitaria de Gengibre' },
  tagline: {
    en: 'Sweet holiday nostalgia, cinnamon warmth and delicious little delights.',
    pt: 'Nostalgia doce, calor de canela e delícias pequeninas.',
  },
  palette: ['#B9783F', '#B75343', '#F2D4AD', '#7E815C', '#B6BAC9'],
  cover: gingerCover,
  scenes: [{ src: gingerScene1, label: { en: 'The Gingerbread Cottage', pt: 'A Casinha de Gengibre' } }],
  pieces: [],
  words: empty,
  quiz: empty,
};

export const forestFriends: ThemePack = {
  id: 'forest-friends',
  ready: false,
  name: { en: 'Forest Friends', pt: 'Amigos da Floresta' },
  tagline: {
    en: 'Gentle friendships and small adventures in a magical winter woodland.',
    pt: 'Amizades gentis e pequenas aventuras num bosque mágico de inverno.',
  },
  palette: ['#9C6C46', '#6F7E5A', '#C2A16C', '#D7D6CF', '#496273'],
  cover: forestCover,
  scenes: [{ src: forestScene1, label: { en: 'Woodland Tea Party', pt: 'Chá no Bosque' } }],
  pieces: [],
  words: empty,
  quiz: empty,
};

export const santasWorkshop: ThemePack = {
  id: 'santas-workshop',
  ready: false,
  name: { en: "Santa's Workshop", pt: 'Oficina do Papai Noel' },
  tagline: {
    en: 'Handmade holiday magic, craftsmanship and the excitement of Christmas Eve.',
    pt: 'Magia feita à mão, capricho e a emoção da véspera de Natal.',
  },
  palette: ['#A34639', '#60714A', '#D7A45C', '#C9B194', '#A4ABC8'],
  cover: workshopCover,
  scenes: [{ src: workshopScene1, label: { en: 'Santa Making Toys', pt: 'Papai Noel Fazendo Brinquedos' } }],
  pieces: [],
  words: empty,
  quiz: empty,
};
