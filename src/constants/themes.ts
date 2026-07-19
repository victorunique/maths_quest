export interface ThemeProperties {
  '--bg-app': string;
  '--bg-surface': string;
  '--text-main': string;
  '--text-muted'?: string;
  '--color-primary': string;
  '--color-secondary': string;
  '--color-accent': string;
}

export const THEMES: Record<string, ThemeProperties> = {
  classic: {
    '--bg-app': '#F0F4F8',
    '--bg-surface': '#FFFFFF',
    '--text-main': '#2C3E50',
    '--text-muted': '#5D6D7E',
    '--color-primary': '#4A90E2',
    '--color-secondary': '#50E3C2',
    '--color-accent': '#FFD166'
  },
  space: {
    '--bg-app': '#0B0F19',
    '--bg-surface': '#161F30',
    '--text-main': '#E2E8F0',
    '--text-muted': '#A0AEC0',
    '--color-primary': '#5C7CFA',
    '--color-secondary': '#3BC9DB',
    '--color-accent': '#FCC419'
  },
  forest: {
    '--bg-app': '#EDF2EE',
    '--bg-surface': '#FFFFFF',
    '--text-main': '#1A2F1C',
    '--text-muted': '#4E6B52',
    '--color-primary': '#2E7D32',
    '--color-secondary': '#81C784',
    '--color-accent': '#C0CA33'
  },
  ocean: {
    '--bg-app': '#E8F1F5',
    '--bg-surface': '#FFFFFF',
    '--text-main': '#1C3D5A',
    '--text-muted': '#4A6B82',
    '--color-primary': '#0288D1',
    '--color-secondary': '#4FC3F7',
    '--color-accent': '#FFA726'
  },
  candy: {
    '--bg-app': '#FFF3F8',
    '--bg-surface': '#FFFFFF',
    '--text-main': '#4E2A3A',
    '--text-muted': '#8E5A70',
    '--color-primary': '#EC4899',
    '--color-secondary': '#F472B6',
    '--color-accent': '#FDE047'
  },
  castle: {
    '--bg-app': '#F4F2F7',
    '--bg-surface': '#FFFFFF',
    '--text-main': '#332940',
    '--text-muted': '#6B5E78',
    '--color-primary': '#7C3AED',
    '--color-secondary': '#A78BFA',
    '--color-accent': '#F59E0B'
  }
};
