import type { ShopItem } from '../types';

export const SHOP_ITEMS: ShopItem[] = [
  // Avatars (Bear is free/default and not listed in shop)
  {
    id: 'astronaut',
    type: 'avatar',
    nameEN: 'Astronaut Owl',
    nameGA: 'Ulchabhán Spásaire',
    cost: 100,
    assetPath: '🚀'
  },
  {
    id: 'robot',
    type: 'avatar',
    nameEN: 'Robot Owl',
    nameGA: 'Ulchabhán Róbó',
    cost: 100,
    assetPath: '🤖'
  },
  {
    id: 'dinosaur',
    type: 'avatar',
    nameEN: 'Dino Owl',
    nameGA: 'Ulchabhán Dineasár',
    cost: 100,
    assetPath: '🦖'
  },
  {
    id: 'unicorn',
    type: 'avatar',
    nameEN: 'Unicorn Owl',
    nameGA: 'Ulchabhán Aonchorn',
    cost: 100,
    assetPath: '🦄'
  },

  // Themes (Classic is free/default and not listed in shop)
  {
    id: 'space',
    type: 'theme',
    nameEN: 'Space Theme',
    nameGA: 'Téama Spáis',
    cost: 250,
    assetPath: 'space'
  },
  {
    id: 'forest',
    type: 'theme',
    nameEN: 'Forest Theme',
    nameGA: 'Téama Foraoise',
    cost: 250,
    assetPath: 'forest'
  },
  {
    id: 'ocean',
    type: 'theme',
    nameEN: 'Ocean Theme',
    nameGA: 'Téama Aigéin',
    cost: 250,
    assetPath: 'ocean'
  },
  {
    id: 'candy',
    type: 'theme',
    nameEN: 'Candy Theme',
    nameGA: 'Téama Milseán',
    cost: 250,
    assetPath: 'candy'
  },
  {
    id: 'castle',
    type: 'theme',
    nameEN: 'Castle Theme',
    nameGA: 'Téama Caisleáin',
    cost: 250,
    assetPath: 'castle'
  },

  // Cosmetics
  {
    id: 'starburst',
    type: 'cosmetic',
    nameEN: 'Starburst Effect',
    nameGA: 'Éifeacht Réaltphléasc',
    cost: 50,
    assetPath: 'starburst'
  },
  {
    id: 'balloon',
    type: 'cosmetic',
    nameEN: 'Balloon Pop Effect',
    nameGA: 'Éifeacht Phléascadh Balúin',
    cost: 50,
    assetPath: 'balloon'
  }
];

export const DEFAULT_AVATARS = [
  { id: 'bear', label: 'Bear', icon: '🐻' },
  { id: 'owl', label: 'Owl', icon: '🦉' },
  { id: 'fox', label: 'Fox', icon: '🦊' }
];
